import { Link, NavLink } from "react-router-dom";

export default function Navbar({ total }) {
  return (
    <header className="navbar">
      <nav className="navbar-content">
        <Link to="/" className="logo">♪ Kodigo Music</Link>

        <div className="nav-links">
          <NavLink to="/" className="nav-link">Inicio</NavLink>
          <NavLink to="/biblioteca" className="nav-link">
            Biblioteca <span className="counter">{total}</span>
          </NavLink>
          <NavLink to="/favoritos" className="nav-link">Favoritos</NavLink>
          <NavLink to="/playlists" className="nav-link">Playlists</NavLink>
          <NavLink to="/agregar" className="nav-link">Agregar</NavLink>
        </div>
      </nav>
    </header>
  );
}
