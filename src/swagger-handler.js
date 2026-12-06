import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

export function serveSwagger(req, res) {
  const { url } = req

  // Servir especificação Swagger JSON
  if (url === '/docs/json') {
    try {
      const swaggerPath = join(__dirname, 'swagger.json')
      const swaggerSpec = readFileSync(swaggerPath, 'utf-8')
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(swaggerSpec)
      return true
    } catch (error) {
      console.error('Error loading swagger.json:', error)
      res.writeHead(500, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ message: 'Failed to load Swagger spec' }))
      return true
    }
  }

  // Servir Swagger UI HTML
  if (url === '/docs' || url === '/docs/') {
    try {
      const uiPath = join(__dirname, 'swagger-ui.html')
      const uiHtml = readFileSync(uiPath, 'utf-8')
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(uiHtml)
      return true
    } catch (error) {
      console.error('Error loading swagger-ui.html:', error)
      res.writeHead(500, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ message: 'Failed to load Swagger UI' }))
      return true
    }
  }

  return false
}
