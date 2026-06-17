import { useState, useEffect, useMemo, useRef } from "react";
import { api } from "../hooks/useApi";
import { useToast } from "../context/ToastContext";
import HeroCard from "../components/HeroCard";
import HeroForm from "../components/HeroForm";
import ConfirmDialog from "../components/ConfirmDialog";
import "./HeroesPage.css";

export default function HeroesPage({ house, addRef }) {
  const { addToast } = useToast();
  const [heroes, setHeroes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [formHero, setFormHero] = useState(null);   // null = closed, {} = new, {...} = edit
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setLoading(true);
    const res = await api.getAll(house);
    if (res.success) setHeroes(res.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [house]);

  // Client-side filter by name
  const filtered = useMemo(() => {
    if (!search.trim()) return heroes;
    const q = search.toLowerCase();
    return heroes.filter((h) => h.name.toLowerCase().includes(q));
  }, [heroes, search]);

  const handleAdd = () => { setFormHero(null); setShowForm(true); };

  // Expose handleAdd to parent via ref
  useEffect(() => {
    if (addRef) addRef.current = handleAdd;
  }, [addRef]);
  const handleEdit = (hero) => { setFormHero(hero); setShowForm(true); };

  const handleSave = async (data) => {
    let res;
    if (formHero?._id) {
      res = await api.update(formHero._id, data);
    } else {
      res = await api.create(data);
    }
    if (res.success) {
      addToast(res.message, "success");
      setShowForm(false);
      load();
    } else {
      addToast(res.message || "Error al guardar", "error");
    }
  };

  const handleDeleteConfirm = async (id) => {
    const res = await api.remove(id);
    if (res.success) {
      addToast(res.message, "success");
      setDeleteTarget(null);
      load();
    } else {
      addToast(res.message || "Error al eliminar", "error");
    }
  };

  const TITLES = {
    undefined: "Todos los Héroes",
    marvel:    "🔴 Universo Marvel",
    dc:        "🔵 Universo DC",
  };

  return (
    <main className="heroes-page container">
      <div className="page-header">
        <div>
          <h1 className="page-title">{TITLES[house]}</h1>
          <p className="page-count">{filtered.length} personaje{filtered.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Buscar por nombre…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>×</button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="loader-wrap"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span>🦸</span>
          <p>{search ? `No se encontraron héroes con "${search}"` : "No hay héroes cargados aún."}</p>
        </div>
      ) : (
        <div className="grid-heroes">
          {filtered.map((h) => (
            <HeroCard
              key={h._id}
              hero={h}
              onEdit={handleEdit}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      {showForm && (
        <HeroForm
          hero={formHero}
          onClose={() => setShowForm(false)}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        hero={deleteTarget}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteTarget(null)}
      />
    </main>
  );
}

// Expose handleAdd for Navbar's button via prop drilling from App
HeroesPage.displayName = "HeroesPage";
