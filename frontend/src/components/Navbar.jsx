import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ onAdd }) {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-icon">⚡</span>
          <span className="brand-text">HEROES<em>DB</em></span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/"       className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} end>Todos</NavLink>
          <NavLink to="/marvel" className={({ isActive }) => isActive ? "nav-link active marvel" : "nav-link"}>Marvel</NavLink>
          <NavLink to="/dc"     className={({ isActive }) => isActive ? "nav-link active dc"     : "nav-link"}>DC</NavLink>
        </div>

        <button className="btn btn-primary" onClick={onAdd}>
          ＋ Nuevo Héroe
        </button>
      </div>
    </nav>
  );
}
