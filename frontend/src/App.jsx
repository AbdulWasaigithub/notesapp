import { useState, useEffect, useCallback } from "react";
import { getNotes, createNote, updateNote, deleteNote } from "./api";
import NoteCard from "./components/NoteCard";
import NoteForm from "./components/NoteForm";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [toast, setToast] = useState(null);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getNotes(search, activeTag);
      setNotes(data);
    } catch {
      showToast("Failed to load notes", "error");
    } finally {
      setLoading(false);
    }
  }, [search, activeTag]);

  useEffect(() => {
    const delay = setTimeout(fetchNotes, 300);
    return () => clearTimeout(delay);
  }, [fetchNotes]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreate = async (data) => {
    try {
      await createNote(data);
      setShowForm(false);
      showToast("Note created!");
      fetchNotes();
    } catch (e) {
      showToast(e.response?.data?.error || "Error creating note", "error");
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateNote(editingNote.id, data);
      setEditingNote(null);
      showToast("Note updated!");
      fetchNotes();
    } catch (e) {
      showToast(e.response?.data?.error || "Error updating note", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await deleteNote(id);
      showToast("Note deleted");
      fetchNotes();
    } catch {
      showToast("Error deleting note", "error");
    }
  };

  const handleTagClick = (tag) => {
    setActiveTag((prev) => (prev === tag ? "" : tag));
    setSearch("");
  };

  const clearFilters = () => { setSearch(""); setActiveTag(""); };

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div>
            <div style={styles.logo}>NOTEVAULT</div>
            <div style={styles.tagline}>Your thoughts, persisted.</div>
          </div>
          <button onClick={() => { setEditingNote(null); setShowForm(true); }} style={styles.newBtn}>
            + New Note
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div style={styles.searchBar}>
        <div style={styles.searchInner}>
          <input
            style={styles.searchInput}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setActiveTag(""); }}
            placeholder="Search notes by title or content..."
          />
          {(search || activeTag) && (
            <button onClick={clearFilters} style={styles.clearBtn}>
              {activeTag ? `#${activeTag} ✕` : "Clear"}
            </button>
          )}
        </div>
        <div style={styles.count}>
          {loading ? "Loading..." : `${notes.length} note${notes.length !== 1 ? "s" : ""}`}
        </div>
      </div>

      {/* Notes Grid */}
      <main style={styles.main}>
        {!loading && notes.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>📝</div>
            <div style={styles.emptyText}>
              {search || activeTag ? "No notes match your search." : "No notes yet. Create your first one!"}
            </div>
          </div>
        ) : (
          <div style={styles.grid}>
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={(n) => { setEditingNote(n); setShowForm(false); }}
                onDelete={handleDelete}
                onTagClick={handleTagClick}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      {showForm && (
        <NoteForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}
      {editingNote && (
        <NoteForm
          initial={editingNote}
          onSubmit={handleUpdate}
          onCancel={() => setEditingNote(null)}
        />
      )}

      {/* Toast  */}
      {toast && (
        <div style={{ ...styles.toast, background: toast.type === "error" ? "var(--danger)" : "var(--accent)", color: toast.type === "error" ? "#fff" : "#0e0e0e" }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

const styles = {
  app: { minHeight: "100vh", display: "flex", flexDirection: "column" },
  header: {
    borderBottom: "1px solid var(--border)",
    background: "var(--surface)",
    padding: "0 32px",
  },
  headerInner: {
    maxWidth: "1100px", margin: "0 auto",
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "20px 0",
  },
  logo: {
    fontSize: "22px", fontWeight: 800, letterSpacing: "6px",
    color: "var(--accent)",
  },
  tagline: { fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" },
  newBtn: {
    background: "var(--accent)", color: "#0e0e0e",
    border: "none", borderRadius: "var(--radius)",
    padding: "12px 24px", fontSize: "14px", fontWeight: 800,
    letterSpacing: "0.5px",
  },
  searchBar: {
    borderBottom: "1px solid var(--border)",
    padding: "16px 32px",
    background: "var(--surface)",
  },
  searchInner: {
    maxWidth: "1100px", margin: "0 auto",
    display: "flex", gap: "12px", alignItems: "center",
  },
  searchInput: {
    flex: 1, background: "var(--surface2)",
    border: "1px solid var(--border)", borderRadius: "var(--radius)",
    color: "var(--text)", padding: "11px 16px",
    fontSize: "14px", outline: "none",
  },
  clearBtn: {
    background: "none", border: "1px solid var(--border)",
    color: "var(--accent)", borderRadius: "var(--radius)",
    padding: "10px 16px", fontSize: "12px", fontWeight: 700,
    whiteSpace: "nowrap",
  },
  count: {
    maxWidth: "1100px", margin: "8px auto 0",
    fontSize: "11px", color: "var(--text-muted)",
    fontFamily: "var(--font-mono)",
  },
  main: { flex: 1, padding: "32px", maxWidth: "1100px", margin: "0 auto", width: "100%" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
  empty: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "80px 0", gap: "16px",
  },
  emptyIcon: { fontSize: "48px" },
  emptyText: { color: "var(--text-muted)", fontSize: "15px" },
  toast: {
    position: "fixed", bottom: "24px", right: "24px",
    padding: "14px 24px", borderRadius: "6px",
    fontSize: "14px", fontWeight: 700,
    boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
    animation: "fadeUp 0.3s ease",
    zIndex: 200,
  },
};
