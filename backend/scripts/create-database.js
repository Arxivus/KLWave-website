const { Client } = require("pg");
const { databaseUrl } = require("../src/config/env");

/**
 * Создаёт базу данных PostgreSQL, если её ещё нет (подключается к `postgres`).
 *
 * @returns {Promise<void>}
 */
async function main() {
  const url = new URL(databaseUrl);
  const dbName = url.pathname.replace(/^\//, "") || "kl_wave_miniapp";

  url.pathname = "/postgres";

  const client = new Client({ connectionString: url.toString() });

  await client.connect();

  try {
    const exists = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [
      dbName,
    ]);

    if (exists.rowCount === 0) {
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Database created: ${dbName}`);
    } else {
      console.log(`Database already exists: ${dbName}`);
    }
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
