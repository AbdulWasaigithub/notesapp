# NoteVault 📝

A persistent notes app with search, tagging, and full CRUD — built with React + Vite (frontend) and Node.js + Express + MySQL (backend).

---

## Requirements

- Node.js v18+
- MySQL running locally

---

## Setup & Run

### 1. MySQL — create the database

```sql
CREATE DATABASE notesapp;
```

> The `notes` table is created automatically on first run.

### 2. Configure DB credentials

Open `backend/db.js` and update:

```js
user: "root",       // your MySQL username
password: "",       // your MySQL password
```

### 3. Backend

```bash
cd backend
npm install
node server.js
```

Runs at → http://localhost:5000

### 4. Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
```

Runs at → http://localhost:5173

---

## Features

- ✅ Create, view, edit, delete notes
- 🔍 Real-time search by title or content
- 🏷️ Tag notes and filter by tag (click any tag)
- 💾 Data persists in MySQL across restarts
