import { getCover } from "../data/songs";

// Las acciones son opcionales: en Inicio la tarjeta solo muestra información
export default function SongCard({ song, playlists = [], onDelete, onToggleFavorite, onAddToPlaylist }) {
  return (
    <article className="card">
      <img className="cover" src={getCover(song.id)} alt={`Portada de ${song.title}`} />
      <h3 className="card-title">{song.title}</h3>
      <p className="card-artist">{song.artist}</p>
      <span className="tag">{song.genre}</span>

      {onToggleFavorite && (
        <button type="button" className="btn-favorite" aria-pressed={!!song.isFavorite} onClick={() => onToggleFavorite(song.id)}>
          {song.isFavorite ? "♥ Favorita" : "♡ Favorito"}
        </button>
      )}

      {onAddToPlaylist && playlists.length > 0 && (
        <select
          className="playlist-select"
          aria-label={`Agregar ${song.title} a una playlist`}
          value=""
          onChange={(event) => onAddToPlaylist(event.target.value, song.id)}
        >
          <option value="" disabled>+ Playlist</option>
          {playlists.map((playlist) => (
            <option key={playlist.id} value={playlist.id}>
              {playlist.songIds.includes(song.id) ? "✓ " : ""}{playlist.name}
            </option>
          ))}
        </select>
      )}

      {onDelete && (
        <button type="button" className="btn-delete" onClick={() => onDelete(song.id)}>
          Eliminar
        </button>
      )}
    </article>
  );
}
