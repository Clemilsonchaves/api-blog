import pg from 'pg'
import Postgrator from 'postgrator'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export async function runMigrations() {
  const client = new pg.Client({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'blog_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
  })

  const migrationPattern = path.resolve(__dirname, '../../migrations/*.sql')
  console.log('Migration pattern:', migrationPattern)

  const postgrator = new Postgrator({
    migrationPattern,
    driver: 'pg',
    database: process.env.DB_NAME || 'blog_db',
    schemaTable: 'schema_migrations',
    validateChecksums: false,
    execQuery: (query) => client.query(query),
  })

  try {
    await client.connect()
    const appliedMigrations = await postgrator.migrate()
    console.log('Migrations applied:', appliedMigrations)
    await client.end()
    return appliedMigrations
  } catch (error) {
    console.error('Migration error:', error)
    await client.end()
    throw error
  }
}
