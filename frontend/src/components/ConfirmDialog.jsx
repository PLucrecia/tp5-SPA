export default function ConfirmDialog({ hero, onConfirm, onClose }) {
  if (!hero) return null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 420, textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: ".5rem" }}>⚠️</div>
        <h2 className="modal-title" style={{ marginBottom: ".75rem" }}>¿Eliminar héroe?</h2>
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
          Estás por eliminar a <strong style={{ color: "var(--text)" }}>{hero.name}</strong>. Esta acción no se puede deshacer.
        </p>
        <div style={{ display: "flex", gap: ".75rem", justifyContent: "center" }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn-danger" onClick={() => onConfirm(hero._id)}>Eliminar</button>
        </div>
      </div>
    </div>
  );
}
