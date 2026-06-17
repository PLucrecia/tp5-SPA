import { Link } from "react-router-dom";
import "./HeroCard.css";

const TRUNCATE = 120;

export default function HeroCard({ hero, onEdit, onDelete }) {
  const bioShort =
    hero.bio.length > TRUNCATE ? hero.bio.slice(0, TRUNCATE) + "…" : hero.bio;

  return (
    <article className="hero-card">
      <Link to={`/hero/${hero._id}`} className="hero-card-link">
        <div className="hero-card-img-wrap">
          <img
            src={hero.images[0]}
            alt={hero.name}
            className="hero-card-img"
            loading="lazy"
            onError={(e) => { e.target.src = "https://via.placeholder.com/200?text=Hero"; }}
          />
          <span className={`chip chip-${hero.house} hero-house-badge`}>
            {hero.house === "marvel" ? "Marvel" : "DC"}
          </span>
        </div>
        <div className="hero-card-body">
          <h3 className="hero-card-name">{hero.name}</h3>
          {hero.realName && (
            <p className="hero-card-realname">{hero.realName}</p>
          )}
          <p className="hero-card-bio">{bioShort}</p>
        </div>
      </Link>
      <div className="hero-card-actions">
        <button className="btn btn-ghost" onClick={() => onEdit(hero)}>✏️ Editar</button>
        <button className="btn btn-danger" onClick={() => onDelete(hero)}>🗑 Eliminar</button>
      </div>
    </article>
  );
}
