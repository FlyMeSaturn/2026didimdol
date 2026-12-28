import { schemas, examples, exampleSQL } from './initial.js';

export function initialize(storage, kind) {
  storage.transactionSync(() => {
    const sql = storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS migrations (version INTEGER PRIMARY KEY, kind TEXT NOT NULL)");
    const previous = sql.exec("SELECT kind FROM migrations WHERE version=1").toArray()[0];
    if (previous) {
      if (previous.kind !== kind) throw new Error("Board type mismatch");
      return;
    }
    for (const query of schemas[kind]) sql.exec(query);
    sql.exec("CREATE TABLE files (key TEXT PRIMARY KEY, bytes BLOB NOT NULL, etag TEXT NOT NULL)");
    if (kind === 'webapp') {
      for (const row of examples) sql.exec(exampleSQL, ...row);
    }
    sql.exec("INSERT INTO migrations VALUES(1, ?)", kind);
  });
}

// Reuse the existing D1 statement interface, executing batches atomically in SQLite.
export function database(storage) {
  function statement(query, params = []) {
    function execute() {
      const cursor = storage.sql.exec(query, ...params);
      const results = cursor.toArray();
      return { results, meta: { changes: cursor.rowsWritten } };
    }
    return {
      bind: (...args) => statement(query, args),
      execute,
      async first() { return execute().results[0] ?? null; },
      async all() { return execute(); },
      async run() { return execute(); }
    };
  }
  return {
    prepare: statement,
    async batch(commands) {
      return storage.transactionSync(() => commands.map(c => c.execute()));
    }
  };
}

// All images are limited to 1.5 MB by the original upload handler. Videos use links.
export function bucket(storage) {
  const sql = storage.sql;
  return {
    async put(key, bytes) {
      const buffer = ArrayBuffer.isView(bytes)
        ? bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
        : bytes;
      if (!(buffer instanceof ArrayBuffer) || buffer.byteLength > 1500000) throw new Error("Invalid media");
      sql.exec("INSERT INTO files VALUES(?, ?, ?) ON CONFLICT(key) DO NOTHING", key, buffer, '"' + crypto.randomUUID() + '"');
    },
    async get(key, opts) {
      const row = sql.exec("SELECT bytes, etag FROM files WHERE key=?", key).toArray()[0];
      if (!row) return null;
      const r = opts?.range;
      return { body: r ? row.bytes.slice(r.offset, r.offset + r.length) : row.bytes, httpEtag: row.etag };
    },
    async delete(keys) {
      for (const key of [keys].flat()) sql.exec("DELETE FROM files WHERE key=?", key);
    }
  };
}
