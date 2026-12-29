const fs = require("fs");
const path = require("path");

// Named JSON values that survive restarts. With MONGODB_URI set they live in MongoDB; otherwise
// in files under DATA_DIR, which is fine locally but gets wiped by hosts like Render's free plan.
const isPersistent = Boolean(process.env.MONGODB_URI);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");

const files = {
  async load(name, isValid) {
    const file = path.join(DATA_DIR, `${name}.json`);
    let raw;
    try {
      raw = fs.readFileSync(file, "utf-8");
    } catch (err) {
      if (err.code === "ENOENT") return undefined; // nothing saved yet
      throw err;
    }
    try {
      const value = JSON.parse(raw);
      if (isValid(value)) return value;
    } catch {
      // fall through to the backup below
    }
    // Unreadable file: move it aside so the next save can't overwrite the old data
    const backup = path.join(DATA_DIR, `${name}.corrupt-${Date.now()}.json`);
    fs.renameSync(file, backup);
    console.error(`${name}.json was unreadable. It was kept as ${backup} and a new file was started.`);
    return undefined;
  },
  async save(name, value) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    // Write to a temp file, then rename, so a crash mid-write can't damage the real file
    const file = path.join(DATA_DIR, `${name}.json`);
    fs.writeFileSync(`${file}.tmp`, JSON.stringify(value, null, 2), "utf-8");
    fs.renameSync(`${file}.tmp`, file);
  },
};

let connection;
function collection() {
  if (!connection) {
    const { MongoClient } = require("mongodb");
    const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    connection = client.connect().then(() => client.db("armup").collection("store"));
    connection.catch(() => {
      connection = undefined; // try again on the next request
    });
  }
  return connection;
}

const mongo = {
  async load(name) {
    const doc = await (await collection()).findOne({ _id: name });
    return doc ? JSON.parse(doc.json) : undefined;
  },
  // Kept as a JSON string, so keys like "google.com" need no escaping
  async save(name, value) {
    await (await collection()).replaceOne({ _id: name }, { json: JSON.stringify(value), savedAt: new Date() }, { upsert: true });
  },
};

const backend = isPersistent ? mongo : files;

function createStore(name, fallback) {
  const isValid = (value) =>
    value !== null && typeof value === "object" && Array.isArray(value) === Array.isArray(fallback);
  let queue = Promise.resolve();

  const read = async () => (await backend.load(name, isValid)) ?? structuredClone(fallback);

  // Runs `change(value)` and saves the value it mutated; return false from it to skip saving.
  // Updates wait for each other, so two at once can't overwrite one another.
  function update(change) {
    const run = queue.then(async () => {
      const value = await read();
      const result = change(value);
      if (result !== false) await backend.save(name, value);
      return result;
    });
    queue = run.catch(() => {});
    return run;
  }

  return { read, update };
}

module.exports = { createStore, isPersistent };
