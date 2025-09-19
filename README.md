# monsters-api-express-ts

A small, well-structured **Express + TypeScript** REST API using **MySQL2** and **dotenv**.  
The project follows a **layer-first** architecture:

- **db** (connection/SQL)
- **data** (DAO/Repository)
- **services** (domain logic)
- **routes** (HTTP/API)
- **middleware** (404/error)
- **config** (env/app settings)

Example feature: `monsters`.

---

## 🚀 Features

- TypeScript with ESM (NodeNext)
- MySQL2 (Promise API)
- Environment variables via dotenv (`.env` / `.env.example`)
- Fast dev loop (tsc watch + nodemon)
- Centralized error handling and 404 middleware
- Clear separation of data, service, and route layers

---

## 🧱 Tech Stack

- Node.js, Express
- TypeScript (ES2020, ESM)
- MySQL2
- ESLint

---

## 🗂️ Folder Structure

```

src/
app.ts
config/
env.ts
appConfig.ts
db/
index.ts
sql/
monsters.sql
data/
monsters.data.ts
services/
monsters.service.ts
routes/
monsters.routes.ts
middleware/
errorHandler.ts
notFound.ts
public/
index.html

```

---

## ✅ Prerequisites

- Node.js ≥ 18 LTS
- MySQL 8 (or compatible server)

---

## 🔧 Setup

### 1) Install

```bash
npm install
```

### 2) Environment Variables

Copy the template and fill your values:

```bash
# Windows PowerShell
Copy-Item .env.example .env
# macOS/Linux
cp .env.example .env
```

`.env.example`:

```env
DB_HOST=
DB_PORT=3306
DB_USER=
DB_PASSWORD=
DB_NAME=
PORT=3000
NODE_ENV=development
```

### 3) Database

Create the database + table (or run `src/db/sql/monsters.sql`):

```sql
CREATE DATABASE IF NOT EXISTS monsters_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE monsters_db;

CREATE TABLE IF NOT EXISTS monsters (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name   VARCHAR(100) NOT NULL,
  age    INT          NOT NULL,
  weapon VARCHAR(100) NULL
);

-- optional seed data
INSERT INTO monsters (name, age, weapon) VALUES
('Gronk', 120, 'Spiked Club'),
('Mira',   88, 'Ice Staff'),
('Zharr', 210, NULL);
```

Update your `.env` (e.g., `DB_NAME=monsters_db`).

### 4) Run in development

```bash
npm run dev
```

This runs `tsc -w` and `nodemon dist/app.js` in parallel.

Server starts at `http://localhost:3000` (unless `PORT` is set).

---

## 🧪 API

### GET `/api/monsters`

Returns all monsters.

**Example:**

```bash
curl http://localhost:3000/api/monsters
```

**Sample response:**

```json
[
  {
    "id": 1,
    "name": "Gronk",
    "age": 120,
    "weapon": "Spiked Club",
    "displayName": "Gronk is 120 years old and is wielding Spiked Club as main weapon"
  }
]
```

> Note: `displayName` is composed in the service layer for presentation.

---

## 🧩 NPM Scripts

```json
{
  "scripts": {
    "start": "node dist/app.js",
    "build": "tsc",
    "build:watch": "tsc -w",
    "serve": "nodemon dist/app.js",
    "dev": "npm-run-all --parallel build:watch serve"
  }
}
```

- **dev**: compile-on-save + restart server
- **build**: one-time TypeScript compile
- **start**: run compiled code

---

## ⚙️ Configuration

- `src/config/env.ts` loads `.env` and exposes parsed values (e.g., `PORT` and `DB_PORT` as numbers).
- `src/config/appConfig.ts` derives app flags (e.g., `isDev`) and the port.

---

## 🛡️ Error Handling & 404

- `src/middleware/notFound.ts` — returns 404 for unknown routes
- `src/middleware/errorHandler.ts` — catches errors and returns JSON

---

## 🔒 Security

- **.env** is gitignored. Never commit secrets.
- Commit **`.env.example`** (no secrets) so others know what variables to set.

---

## 📝 License

MIT
