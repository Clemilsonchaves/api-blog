import pg from "pg";
import Postgrator from "postgrator";

const action = process.argv[2] ?? "up";
const target = process.argv[3];

const client = new pg.Client({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

const postgrator = new Postgrator({
  migrationPattern: new URL("../migrations/*", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"),
  driver: "pg",
  database: process.env.DB_NAME,
  schemaTable: "schema_migrations",
  validateChecksums: true,
  execQuery: (query) => client.query(query),
});

try {
  await client.connect();
  const current = await postgrator.getDatabaseVersion();

  if (action === "up") {
    const applied = await postgrator.migrate(target ?? "max");
    console.log(`Applied ${applied.length} migration(s). Version: ${await postgrator.getDatabaseVersion()}`);
  } else if (action === "rollback") {
    // Without an explicit target, go back one version
    const versions = (await postgrator.getMigrations())
      .filter((m) => m.action === "do")
      .map((m) => m.version)
      .sort((a, b) => a - b);
    const previous = versions[versions.indexOf(current) - 1] ?? 0;
    const applied = await postgrator.migrate(target ?? String(previous));
    console.log(`Rolled back ${applied.length} migration(s). Version: ${await postgrator.getDatabaseVersion()}`);
  } else if (action === "status") {
    console.log(`Current version: ${current}`);
    console.log(`Latest version:  ${await postgrator.getMaxVersion()}`);
  } else {
    throw new Error(`Unknown action "${action}". Use up, rollback or status.`);
  }
} catch (err) {
  console.error(err.message || err.errors?.map((e) => e.message).join("; ") || err.code || err);
  process.exitCode = 1;
} finally {
  await client.end();
}
