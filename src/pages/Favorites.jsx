import SongGrid from "../components/SongGrid";

export default function Favorites({ songs, ...cardActions }) {
  const favorites = songs.filter((song) => song.isFavorite);

  return (
    <section>
      <h1 className="page-title">Favoritos</h1>
      {favorites.length > 0 ? (
        <SongGrid songs={favorites} {...cardActions} />
      ) : (
        <p className="empty">Marca canciones con ♡ en la Biblioteca.</p>
      )}
    </section>
  );
}
