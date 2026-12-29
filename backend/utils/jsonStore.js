const fs = require("fs");
const path = require("path");

// Point DATA_DIR at a persistent disk when hosting; most hosts wipe the app folder on redeploy.
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");

// A small JSON file store: `read()` returns the saved value or `fallback`, `write(value)` replaces it.
function createStore(filename, fallback) {
  const file = path.join(DATA_DIR, filename);
  const isValid = (value) =>
    value !== null && typeof value === "object" && Array.isArray(value) === Array.isArray(fallback);

  function read() {
    let raw;
    try {
      raw = fs.readFileSync(file, "utf-8");
    } catch (err) {
      if (err.code === "ENOENT") return structuredClone(fallback); // nothing saved yet
      throw err;
    }

    try {
      const value = JSON.parse(raw);
      if (isValid(value)) return value;
    } catch {
      // fall through to the backup below
    }

    // Unreadable file: move it aside so the next save can't overwrite the old data
    const backup = file.replace(/\.json$/, "") + `.corrupt-${Date.now()}.json`;
    fs.renameSync(file, backup);
    console.error(`${filename} was unreadable. It was kept as ${backup} and a new file was started.`);
    return structuredClone(fallback);
  }

  function write(value) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    // Write to a temp file, then rename, so a crash mid-write can't damage the real file
    const temp = `${file}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(value, null, 2), "utf-8");
    fs.renameSync(temp, file);
  }

  return { read, write };
}

module.exports = { createStore };
