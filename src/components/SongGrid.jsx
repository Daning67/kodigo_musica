import SongCard from "./SongCard";

export default function SongGrid({ songs, ...cardActions }) {
  return (
    <div className="grid">
      {songs.map((song) => (
        <SongCard key={song.id} song={song} {...cardActions} />
      ))}
    </div>
  );
}
