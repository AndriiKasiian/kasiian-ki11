# Server

Express REST API для карток з MySQL.

## Запуск

```bash
npm install
npm run dev
```

## SQL для таблиці cards

```sql
CREATE TABLE IF NOT EXISTS cards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  description TEXT NOT NULL
);
```

API:

- GET /api/cards
- POST /api/cards
- PUT /api/cards/:id
- DELETE /api/cards/:id
