# Exemplos de Testes dos Endpoints

## GET /posts/draft

Retorna todos os posts no banco de dados.

```bash
curl -X GET http://localhost:8080/posts/draft \
  -H "Content-Type: application/json"
```

**Resposta esperada:**
```json
{
  "data": []
}
```

Quando há posts:
```json
{
  "data": [
    {
      "id": "abc123def456",
      "title": "Meu Primeiro Post",
      "content": "# Conteúdo do post...",
      "created_at": "2026-11-30T10:30:00.000Z",
      "published_at": null,
      "approved_at": null,
      "rejected_at": null
    }
  ]
}
```

## POST /posts/draft

Cria um novo post usando IA para gerar o conteúdo baseado em uma ideia.

```bash
curl -X POST http://localhost:8080/posts/draft \
  -H "Content-Type: application/json" \
  -d '{
    "idea": "Um artigo sobre as melhores práticas de Node.js"
  }'
```

**Resposta esperada (201 Created):**
```json
{
  "data": {
    "id": "xyz789uvw012",
    "title": "Melhores Práticas de Node.js",
    "content": "# Melhores Práticas de Node.js\n\nNode.js é...",
    "created_at": "2026-11-30T10:35:00.000Z",
    "published_at": null,
    "approved_at": null,
    "rejected_at": null
  }
}
```

## Testando com Postman

### GET /posts/draft
1. Criar nova requisição
2. Selecionar método: `GET`
3. URL: `http://localhost:8080/posts/draft`
4. Clique em "Send"

### POST /posts/draft
1. Criar nova requisição
2. Selecionar método: `POST`
3. URL: `http://localhost:8080/posts/draft`
4. Ir para aba "Body"
5. Selecionar "raw" e "JSON"
6. Inserir:
```json
{
  "idea": "Uma ideia para seu post"
}
```
7. Clique em "Send"

## Usando JavaScript/Fetch

```javascript
// GET todos os posts
async function getPosts() {
  const response = await fetch('http://localhost:8080/posts/draft')
  const data = await response.json()
  console.log(data)
}

// POST novo post
async function createPost(idea) {
  const response = await fetch('http://localhost:8080/posts/draft', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idea })
  })
  const data = await response.json()
  console.log(data)
}

// Usar
getPosts()
createPost('Uma ideia para um post interessante')
```
