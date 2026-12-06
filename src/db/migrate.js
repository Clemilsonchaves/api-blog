import pg from 'pg'
import Postgrator from 'postgrator'

export async function runMigrations() {
  const client = new pg.Client({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'blog_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
  })

  const migrationPattern = new URL('../../migrations/*', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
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
    console.log('Connected to database')
    const migrations = await postgrator.getMigrations()
    console.log('Available migrations:', migrations.map(m => ({ version: m.version, name: m.name })))
    
    const appliedMigrations = await postgrator.migrate()
    console.log('Migrations applied:', appliedMigrations)
    await client.end()
    return appliedMigrations
  } catch (error) {
    console.error('Migration error:', error.message || error)
    await client.end()
    throw error
  }
}
