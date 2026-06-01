export default function NoteCard({ note, onEdit, onDelete, onTagClick }) {
  const tags = note.tags ? note.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const date = new Date(note.created_at).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });

  return (
    <div style={styles.card} className="fade-up">
      <div style={styles.top}>
        <span style={styles.date}>{date}</span>
        <div style={styles.btnGroup}>
          <button onClick={() => onEdit(note)} style={styles.editBtn}>Edit</button>
          <button onClick={() => onDelete(note.id)} style={styles.deleteBtn}>Delete</button>
        </div>
      </div>

      <h2 style={styles.title}>{note.title}</h2>

      {note.content && (
        <p style={styles.content}>
          {note.content.length > 160 ? note.content.slice(0, 160) + "…" : note.content}
        </p>
      )}

      {tags.length > 0 && (
        <div style={styles.tags}>
          {tags.map((tag) => (
            <button key={tag} onClick={() => onTagClick(tag)} style={styles.tag}>
              #{tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "6px",
    padding: "24px",
    display: "flex", flexDirection: "column", gap: "12px",
    transition: "border-color 0.2s, transform 0.2s",
    cursor: "default",
  },
  top: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  date: { fontSize: "11px", color: "var(--text-muted)", fontFamily: "var(--font-mono)" },
  btnGroup: { display: "flex", gap: "8px" },
  editBtn: {
    background: "none", border: "1px solid var(--border)",
    color: "var(--text-muted)", borderRadius: "var(--radius)",
    padding: "4px 12px", fontSize: "12px", fontWeight: 600,
    transition: "border-color 0.2s, color 0.2s",
  },
  deleteBtn: {
    background: "none", border: "1px solid transparent",
    color: "var(--danger)", borderRadius: "var(--radius)",
    padding: "4px 12px", fontSize: "12px", fontWeight: 600,
    opacity: 0.7,
  },
  title: { fontSize: "20px", fontWeight: 800, lineHeight: 1.2, color: "var(--text)" },
  content: {
    fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7,
    fontFamily: "var(--font-mono)", fontWeight: 300,
  },
  tags: { display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "4px" },
  tag: {
    background: "none", border: "1px solid var(--border)",
    color: "var(--accent)", borderRadius: "20px",
    padding: "3px 12px", fontSize: "11px", fontWeight: 600,
    letterSpacing: "0.5px", cursor: "pointer",
    transition: "background 0.2s",
  },
};
