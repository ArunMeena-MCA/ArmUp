const fs = require("fs");
const path = require("path");

// Named JSON values that survive restarts. With TURSO_DATABASE_URL set they live in Turso; otherwise
// in files under DATA_DIR, which is fine locally but gets wiped by hosts like Render's free plan.
const isPersistent = Boolean(process.env.TURSO_DATABASE_URL);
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

let ready;
// Resolves to the Turso client once the table exists
function database() {
  if (!ready) {
    ready = (async () => {
      const { createClient } = require("@libsql/client/web");
      const client = createClient({
        url: process.env.TURSO_DATABASE_URL.trim(),
        authToken: process.env.TURSO_AUTH_TOKEN?.trim(),
        // Give up on a slow database rather than leaving the visitor waiting
        fetch: (request) => fetch(request, { signal: AbortSignal.timeout(8000) }),
      });
      await client.execute("CREATE TABLE IF NOT EXISTS store (name TEXT PRIMARY KEY, json TEXT NOT NULL, saved_at TEXT NOT NULL)");
      return client;
    })();
    ready.catch(() => {
      ready = undefined; // try again on the next request
    });
  }
  return ready;
}

const turso = {
  async load(name) {
    const { rows } = await (await database()).execute({ sql: "SELECT json FROM store WHERE name = ?", args: [name] });
    return rows.length ? JSON.parse(rows[0].json) : undefined;
  },
  async save(name, value) {
    await (await database()).execute({
      sql: "INSERT OR REPLACE INTO store (name, json, saved_at) VALUES (?, ?, ?)",
      args: [name, JSON.stringify(value), new Date().toISOString()],
    });
  },
};

const backend = isPersistent ? turso : files;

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
