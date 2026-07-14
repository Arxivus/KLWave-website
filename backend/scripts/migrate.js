const fs = require("fs");
const path = require("path");
const { pool } = require("../src/db/pool");

/**
 * Применяет SQL-миграции из `backend/db/migrations` в алфавитном порядке.
 *
 * @returns {Promise<void>}
 */
async function main() {
  const migrationsDir = path.join(__dirname, "..", "db", "migrations");
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  const client = await pool.connect();

  try {
    for (const file of files) {
      const migrationPath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(migrationPath, "utf8");

      await client.query(sql);
      console.log("Migration applied:", migrationPath);
    }
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
