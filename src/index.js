import 'dotenv/config'
import http from 'node:http'
import { createPostDraft } from './services/create-post-draft.js'
import { runMigrations } from './db/migrate.js'
import { getAllPosts, insertPost, approvePost, rejectPost, unapprovePost } from './db/queries.js'
import { serveSwagger } from './swagger-handler.js'

const { API_PORT = 8080, API_HOST = 'localhost', API_PROTOCOL = 'http' } = process.env

// Req = Request (Requisição)
// Res = Response (Resposta)
const server = http.createServer((req, res) => {
  const { url, method } = req
  const paths = url.split('?').filter(Boolean)
  const path = paths.at(0) || '/'

  // Servir documentação Swagger
  if (serveSwagger(req, res)) {
    return
  }

  // Health check
  if (path === '/' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify({ status: 'ok', message: 'API Blog is running' }))
  }

  if (path === '/posts/draft' && method === 'GET') {
    return (async () => {
      try {
        const posts = await getAllPosts()
        res.writeHead(200, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ data: posts }))
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ message: error.message }))
      }
    })()
  }

  if (path === '/posts/draft' && method === 'POST') {
    const bodyBuffer = []
    let body = null

    // Armazena o corpo da requisição em um array
    req.on('data', chunk => bodyBuffer.push(chunk))
    req.on('end', async () => {
      try {
        const bodyString = Buffer.concat(bodyBuffer).toString()
        body = JSON.parse(bodyString)

        const post = await createPostDraft(body.idea)
        const savedPost = await insertPost(post)

        res.writeHead(201, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ data: savedPost }))
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ message: error.message }))
      }
    })

    return;
  }

  if (path.match(/^\/posts\/\w+\/approve$/) && method === 'PATCH') {
    const postId = path.split('/')[2]
    return (async () => {
      try {
        const post = await approvePost(postId)
        if (!post) {
          res.writeHead(404, { 'Content-Type': 'application/json' })
          return res.end(JSON.stringify({ message: 'Post not found' }))
        }
        res.writeHead(200, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ data: post }))
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ message: error.message }))
      }
    })()
  }

  if (path.match(/^\/posts\/\w+\/reject$/) && method === 'PATCH') {
    const postId = path.split('/')[2]
    return (async () => {
      try {
        const post = await rejectPost(postId)
        if (!post) {
          res.writeHead(404, { 'Content-Type': 'application/json' })
          return res.end(JSON.stringify({ message: 'Post not found' }))
        }
        res.writeHead(200, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ data: post }))
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ message: error.message }))
      }
    })()
  }

  if (path.match(/^\/posts\/\w+\/unapprove$/) && method === 'PATCH') {
    const postId = path.split('/')[2]
    return (async () => {
      try {
        const post = await unapprovePost(postId)
        if (!post) {
          res.writeHead(404, { 'Content-Type': 'application/json' })
          return res.end(JSON.stringify({ message: 'Post not found' }))
        }
        res.writeHead(200, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ data: post }))
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ message: error.message }))
      }
    })()
  }

  // 404 - Not Found
  res.writeHead(404, { 'Content-Type': 'application/json' })
  return res.end(JSON.stringify({ message: 'Endpoint not found' }))
})

async function start() {
  try {
    await runMigrations()
    server.listen(API_PORT, API_HOST, () => {
      console.log(`Server running on ${API_PROTOCOL}://${API_HOST}:${API_PORT}`)
      console.log("Press CTRL+C to stop")
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

start()