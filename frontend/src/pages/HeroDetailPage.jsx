import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../hooks/useApi";
import { useToast } from "../context/ToastContext";
import Carousel from "../components/Carousel";
import HeroForm from "../components/HeroForm";
import ConfirmDialog from "../components/ConfirmDialog";
import "./HeroDetailPage.css";

const LOGOS = {
  marvel: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Marvel_Logo.svg/320px-Marvel_Logo.svg.png",
  dc:     "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/DC_Comics_logo.svg/320px-DC_Comics_logo.svg.png",
};

export default function HeroDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await api.getOne(id);
    if (res.success) setHero(res.data);
    else navigate("/");
    setLoading(false);
  };

  useEffect(() => { load(); }, [id]);

  const handleSave = async (data) => {
    const res = await api.update(id, data);
    if (res.success) {
      addToast(res.message, "success");
      setShowForm(false);
      setHero(res.data);
    } else {
      addToast(res.message || "Error al actualizar", "error");
    }
  };

  const handleDelete = async () => {
    const res = await api.remove(id);
    if (res.success) {
      addToast(res.message, "success");
      navigate("/");
    } else {
      addToast(res.message || "Error al eliminar", "error");
    }
  };

  if (loading) return <div className="loader-wrap"><div className="spinner" /></div>;
  if (!hero) return null;

  return (
    <main className="detail-page container">
      <button className="btn btn-ghost back-btn" onClick={() => navigate(-1)}>← Volver</button>

      <div className="detail-grid">
        {/* Left: imagen/carrusel */}
        <div className="detail-left">
          <Carousel images={hero.images} alt={hero.name} />
          <img
            src={LOGOS[hero.house]}
            alt={hero.house}
            className="house-logo"
          />
        </div>

        {/* Right: info */}
        <div className="detail-right">
          <span className={`chip chip-${hero.house}`}>{hero.house === "marvel" ? "Marvel" : "DC Comics"}</span>

          <h1 className="detail-name">{hero.name}</h1>

          {hero.realName && (
            <p className="detail-realname">
              <span>Identidad real:</span> {hero.realName}
            </p>
          )}

          <p className="detail-year">Primera aparición: <strong>{hero.year}</strong></p>

          <p className="detail-bio">{hero.bio}</p>

          {hero.equipment && hero.equipment.length > 0 && (
            <div className="detail-equipment">
              <h3 className="section-label">⚔️ Equipamiento</h3>
              <ul className="equip-list">
                {hero.equipment.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          )}

          <div className="detail-actions">
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>✏️ Editar</button>
            <button className="btn btn-danger" onClick={() => setShowConfirm(true)}>🗑 Eliminar</button>
          </div>
        </div>
      </div>

      {showForm && (
        <HeroForm hero={hero} onClose={() => setShowForm(false)} onSave={handleSave} />
      )}

      {showConfirm && (
        <ConfirmDialog
          hero={hero}
          onConfirm={handleDelete}
          onClose={() => setShowConfirm(false)}
        />
      )}
    </main>
  );
}
