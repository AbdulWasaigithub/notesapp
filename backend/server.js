const express = require("express");
const cors = require("cors");
const { pool, initDB } = require("./db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// GET all notes (with optional search)
app.get("/api/notes", async (req, res) => {
  try {
    const { search, tag } = req.query;
    let query = "SELECT * FROM notes";
    const params = [];

    if (search && tag) {
      query += " WHERE (title LIKE ? OR content LIKE ?) AND tags LIKE ?";
      params.push(`%${search}%`, `%${search}%`, `%${tag}%`);
    } else if (search) {
      query += " WHERE title LIKE ? OR content LIKE ?";
      params.push(`%${search}%`, `%${search}%`);
    } else if (tag) {
      query += " WHERE tags LIKE ?";
      params.push(`%${tag}%`);
    }

    query += " ORDER BY created_at DESC";
    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  GET single note 
app.get("/api/notes/:id", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM notes WHERE id = ?", [
      req.params.id,
    ]);
    // Edge case: note not found
    if (rows.length === 0) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  CREATE note 
app.post("/api/notes", async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    // Edge case: title is required
    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    const [result] = await pool.execute(
      "INSERT INTO notes (title, content, tags) VALUES (?, ?, ?)",
      [title.trim(), content || "", tags || ""]
    );

    const [newNote] = await pool.execute("SELECT * FROM notes WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json(newNote[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  UPDATE note 
app.put("/api/notes/:id", async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    // Edge case: title is required
    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    const [result] = await pool.execute(
      "UPDATE notes SET title = ?, content = ?, tags = ? WHERE id = ?",
      [title.trim(), content || "", tags || "", req.params.id]
    );

    // Edge case: note doesn't exist
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    const [updated] = await pool.execute("SELECT * FROM notes WHERE id = ?", [
      req.params.id,
    ]);
    res.json(updated[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  DELETE note 
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const [result] = await pool.execute("DELETE FROM notes WHERE id = ?", [
      req.params.id,
    ]);

    // Edge case: note doesn't exist
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
});
