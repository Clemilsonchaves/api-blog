import { pool } from './connection.js'   

export async function getAllPosts() {
  const query = `
    SELECT id, title, content, created_at, published_at, approved_at, rejected_at
    FROM posts
    ORDER BY created_at DESC
  `

  const result = await pool.query(query)
  return result.rows
}

export async function insertPost(post) {
  const query = `
    INSERT INTO posts (id, title, content, created_at, published_at, approved_at, rejected_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `

  const values = [
    post.id,
    post.title,
    post.content,
    post.created_at,
    post.published_at,
    post.approved_at,
    post.rejected_at,
  ]

  const result = await pool.query(query, values)
  return result.rows[0]
}

export async function approvePost(id) {
  const query = `
    UPDATE posts
    SET approved_at = NOW()
    WHERE id = $1
    RETURNING *
  `

  const result = await pool.query(query, [id])
  return result.rows[0]
}

export async function rejectPost(id) {
  const query = `
    UPDATE posts
    SET rejected_at = NOW()
    WHERE id = $1
    RETURNING *
  `

  const result = await pool.query(query, [id])
  return result.rows[0]
}

export async function unapprovePost(id) {
  const query = `
    UPDATE posts
    SET approved_at = NULL
    WHERE id = $1
    RETURNING *
  `

  const result = await pool.query(query, [id])
  return result.rows[0]
}
