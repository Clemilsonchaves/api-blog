CREATE TABLE posts (
  id VARCHAR(21) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL,
  published_at TIMESTAMP,
  approved_at TIMESTAMP,
  rejected_at TIMESTAMP
);
