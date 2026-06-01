import { useState, useEffect } from "react";

export default function NoteForm({ onSubmit, onCancel, initial }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");
  const [tags, setTags] = useState(initial?.tags || "");
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(initial?.title || "");
    setContent(initial?.content || "");
    setTags(initial?.tags || "");
    setError("");
  }, [initial]);

  const handleSubmit = () => {
    if (!title.trim()) { setError("Title is required."); return; }
    setError("");
    onSubmit({ title, content, tags });
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} className="fade-up">
        <div style={styles.modalHeader}>
          <span style={styles.modalTitle}>{initial ? "EDIT NOTE" : "NEW NOTE"}</span>
          <button onClick={onCancel} style={styles.closeBtn}>✕</button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label}>TITLE</label>
        <input
          style={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
          autoFocus
        />

        <label style={styles.label}>CONTENT</label>
        <textarea
          style={styles.textarea}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note here..."
          rows={6}
        />

        <label style={styles.label}>TAGS <span style={styles.hint}>(comma separated)</span></label>
        <input
          style={styles.input}
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="work, ideas, personal..."
        />

        <div style={styles.actions}>
          <button onClick={onCancel} style={styles.cancelBtn}>Cancel</button>
          <button onClick={handleSubmit} style={styles.submitBtn}>
            {initial ? "Save Changes" : "Create Note"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.75)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 100, padding: "20px",
  },
  modal: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    padding: "32px",
    width: "100%", maxWidth: "560px",
    display: "flex", flexDirection: "column", gap: "12px",
  },
  modalHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "8px",
  },
  modalTitle: {
    fontSize: "11px", fontWeight: 800, letterSpacing: "3px",
    color: "var(--accent)",
  },
  closeBtn: {
    background: "none", border: "none", color: "var(--text-muted)",
    fontSize: "18px", lineHeight: 1, padding: "4px",
  },
  label: {
    fontSize: "10px", fontWeight: 700, letterSpacing: "2px",
    color: "var(--text-muted)",
  },
  hint: { fontWeight: 400, textTransform: "none", letterSpacing: 0 },
  input: {
    background: "var(--surface2)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", color: "var(--text)",
    padding: "12px 14px", fontSize: "15px", width: "100%",
    outline: "none", transition: "border-color 0.2s",
  },
  textarea: {
    background: "var(--surface2)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", color: "var(--text)",
    padding: "12px 14px", fontSize: "14px", width: "100%",
    outline: "none", resize: "vertical", lineHeight: 1.6,
    fontFamily: "var(--font-mono)",
  },
  error: {
    background: "#ff44441a", border: "1px solid var(--danger)",
    color: "var(--danger)", borderRadius: "var(--radius)",
    padding: "10px 14px", fontSize: "13px",
  },
  actions: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "8px" },
  cancelBtn: {
    background: "none", border: "1px solid var(--border)",
    color: "var(--text-muted)", borderRadius: "var(--radius)",
    padding: "10px 20px", fontSize: "13px", fontWeight: 600,
  },
  submitBtn: {
    background: "var(--accent)", border: "none",
    color: "#0e0e0e", borderRadius: "var(--radius)",
    padding: "10px 24px", fontSize: "13px", fontWeight: 800,
    letterSpacing: "0.5px",
  },
};
