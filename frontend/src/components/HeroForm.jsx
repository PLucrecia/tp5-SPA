import { useState, useEffect } from "react";
import "./HeroForm.css";

const EMPTY = {
  name: "", realName: "", year: "", house: "marvel",
  bio: "", equipment: "", images: "",
};

export default function HeroForm({ hero, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(hero);

  useEffect(() => {
    if (hero) {
      setForm({
        name: hero.name || "",
        realName: hero.realName || "",
        year: hero.year || "",
        house: hero.house || "marvel",
        bio: hero.bio || "",
        equipment: (hero.equipment || []).join(", "),
        images: (hero.images || []).join("\n"),
      });
    } else {
      setForm(EMPTY);
    }
  }, [hero]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      name: form.name.trim(),
      realName: form.realName.trim() || null,
      year: Number(form.year),
      house: form.house,
      bio: form.bio.trim(),
      equipment: form.equipment.split(",").map((s) => s.trim()).filter(Boolean),
      images: form.images.split("\n").map((s) => s.trim()).filter(Boolean),
    };
    await onSave(payload);
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? "✏️ Editar Héroe" : "➕ Nuevo Héroe"}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre *</label>
              <input className="form-control" value={form.name} onChange={set("name")} required />
            </div>
            <div className="form-group">
              <label>Nombre real</label>
              <input className="form-control" value={form.realName} onChange={set("realName")} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Año de aparición *</label>
              <input type="number" className="form-control" value={form.year} onChange={set("year")} required min="1900" max="2099" />
            </div>
            <div className="form-group">
              <label>Casa *</label>
              <select className="form-control" value={form.house} onChange={set("house")}>
                <option value="marvel">Marvel</option>
                <option value="dc">DC</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Biografía *</label>
            <textarea className="form-control" rows={4} value={form.bio} onChange={set("bio")} required />
          </div>
          <div className="form-group">
            <label>Equipamiento (separado por comas)</label>
            <input className="form-control" value={form.equipment} onChange={set("equipment")}
              placeholder="Escudo, Batarang, Martillo..." />
          </div>
          <div className="form-group">
            <label>URLs de imágenes * (una por línea, mínimo 1)</label>
            <textarea className="form-control" rows={3} value={form.images} onChange={set("images")}
              required placeholder="https://..." />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Guardando…" : isEdit ? "Actualizar" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
