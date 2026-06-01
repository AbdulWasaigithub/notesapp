# ANSWERS.md

## 1. How to run

**Requirements:** Node.js v18+, MySQL running locally.

```bash
# Step 1: Create the database in MySQL
CREATE DATABASE notesapp;

# Step 2: Set your MySQL credentials in backend/db.js

# Step 3: Start the backend
cd backend && npm install && node server.js

# Step 4: Start the frontend (new terminal)
cd frontend && npm install && npm run dev
```

Open http://localhost:5173 in your browser.

---

## 2. Stack choice

**Chose:** React + Vite (frontend), Node.js + Express (backend), MySQL (database).

- **React + Vite** — fast dev server, component-based UI, easy state management with hooks
- **Express** — minimal, well-documented, easy to add REST routes quickly
- **MySQL** — relational DB, strong data integrity, widely available, easy to run locally

**Worse choice:** MongoDB for this use case — notes have a simple, predictable structure (title, content, tags, timestamps). A document DB adds complexity without benefit here. A plain JSON file would also be worse — it doesn't handle concurrent writes safely and has no query support.

---

## 3. One real edge case

**Empty title validation — handled in two places:**

- **Backend:** `server.js` line 47 (POST) and line 73 (PUT):
  ```js
  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }
  ```
- **Frontend:** `src/components/NoteForm.jsx` line 18:
  ```js
  if (!title.trim()) { setError("Title is required."); return; }
  ```

**Without this handling:** A user could submit a note with an empty title, which would insert a blank or whitespace-only string into the DB. The note list would then display cards with no title, breaking the UI layout and making notes unsearchable.

---

## 4. AI usage

- **Tool:** Claude (Anthropic)
- **Asked for:** Full backend (Express + MySQL) and frontend (React + Vite) starter code for a notes CRUD app
- **What it gave:** Complete file structure, all CRUD routes, React components, CSS styling

**What I changed:**
The AI initially put all state and fetch logic inside `App.jsx` as plain `useEffect` calls without debouncing. I changed the search fetch to use a `setTimeout` debounce (300ms) so the API isn't called on every single keystroke — this is better UX and reduces server load. This is in `App.jsx` inside the `useEffect` that watches `fetchNotes`.

---

## 5. Honest gap

**Input sanitization on tags.** Right now tags are stored as a raw comma-separated string (e.g. `"work, ideas,  personal"`). If a user types inconsistent spacing or casing (`Work` vs `work`), the tag filter can miss matches.

**Fix with more time:** Normalize tags on save — trim and lowercase each tag before inserting into the DB, and store them consistently (e.g. `"work,ideas,personal"`). Alternatively, move tags to a separate `tags` table with a many-to-many relationship, which would make filtering more robust and allow showing all existing tags as clickable chips.
