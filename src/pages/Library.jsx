import { useState } from "react";
import { Link } from "react-router-dom";
import SongGrid from "../components/SongGrid";

export default function Library({ songs, ...cardActions }) {
  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();
  const filteredSongs = songs.filter((song) =>
    `${song.title} ${song.artist}`.toLowerCase().includes(term)
  );

  return (
    <section>
      <h1 className="page-title">Biblioteca</h1>
      <input
        type="search"
        className="search"
        placeholder="Buscar por título o artista"
        aria-label="Buscar canciones"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {filteredSongs.length > 0 ? (
        <SongGrid songs={filteredSongs} {...cardActions} />
      ) : (
        <div className="empty">
          <p>No hay canciones para mostrar.</p>
          <Link to="/agregar" className="btn">Agregar canción</Link>
        </div>
      )}
    </section>
  );
}
