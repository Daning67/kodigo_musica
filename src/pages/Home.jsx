import { Link } from "react-router-dom";
import SongGrid from "../components/SongGrid";

export default function Home({ songs }) {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Tu música, en un solo lugar</h1>
          <p>Descubre canciones y arma tu propia biblioteca.</p>
          <Link to="/agregar" className="btn">Agregar canción</Link>
        </div>
        <img className="hero-art" src="/covers/default.svg" alt="" />
      </section>

      <h2 className="section-title">Agregadas recientemente</h2>
      <SongGrid songs={songs.slice(0, 4)} />
    </>
  );
}
