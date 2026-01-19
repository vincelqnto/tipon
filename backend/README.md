# Backend — Tipon

Quick steps to get the backend running locally (MySQL required):

1. Install dependencies

```bash
cd backend
npm install
```

2. Create database + table (auto):

```bash
npm run setup-db
```

If the above fails, run this SQL in your MySQL client:

```sql
CREATE DATABASE IF NOT EXISTS money_app CHARACTER SET utf8mb4;
USE money_app;

CREATE TABLE IF NOT EXISTS cards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  card_type INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

3. Start server

```bash
npm start
```

Endpoints:
- GET /health — health check
- POST /add-money { amount: number } — insert
- GET /totals — aggregated totals by card_type

If you use non-default MySQL credentials, set environment variables or edit `server.js` connection config.
