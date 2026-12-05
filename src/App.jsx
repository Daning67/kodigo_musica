import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Library from "./pages/Library";
import AddSong from "./pages/AddSong";
import NotFound from "./pages/NotFound";
import Favorites from "./pages/Favorites";
import Playlists from "./pages/Playlists";
import useLocalStorage from "./hooks/useLocalStorage";
import { initialSongs } from "./data/songs";

export default function App() {
  const [songs, setSongs] = useLocalStorage("kodigoMusicSongs", initialSongs);
  const [playlists, setPlaylists] = useLocalStorage("kodigoMusicPlaylists", []);

  const addSong = (song) => {
    setSongs([{ ...song, id: crypto.randomUUID() }, ...songs]);
  };

  const deleteSong = (id) => {
    setSongs(songs.filter((song) => song.id !== id));
    // También se quita de las playlists
    setPlaylists(playlists.map((playlist) => ({
      ...playlist,
      songIds: playlist.songIds.filter((songId) => songId !== id),
    })));
  };

  const toggleFavorite = (id) => {
    setSongs(songs.map((song) =>
      song.id === id ? { ...song, isFavorite: !song.isFavorite } : song
    ));
  };

  const createPlaylist = (name) => {
    setPlaylists([...playlists, { id: crypto.randomUUID(), name, songIds: [] }]);
  };

  const deletePlaylist = (id) => {
    setPlaylists(playlists.filter((playlist) => playlist.id !== id));
  };

  const addToPlaylist = (playlistId, songId) => {
    setPlaylists(playlists.map((playlist) =>
      playlist.id === playlistId && !playlist.songIds.includes(songId)
        ? { ...playlist, songIds: [...playlist.songIds, songId] }
        : playlist
    ));
  };

  const removeFromPlaylist = (playlistId, songId) => {
    setPlaylists(playlists.map((playlist) =>
      playlist.id === playlistId
        ? { ...playlist, songIds: playlist.songIds.filter((id) => id !== songId) }
        : playlist
    ));
  };

  const cardActions = {
    playlists,
    onDelete: deleteSong,
    onToggleFavorite: toggleFavorite,
    onAddToPlaylist: addToPlaylist,
  };

  return (
    <BrowserRouter>
      <Navbar total={songs.length} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home songs={songs} />} />
          <Route path="/biblioteca" element={<Library songs={songs} {...cardActions} />} />
          <Route path="/favoritos" element={<Favorites songs={songs} {...cardActions} />} />
          <Route
            path="/playlists"
            element={
              <Playlists
                songs={songs}
                playlists={playlists}
                onCreate={createPlaylist}
                onDelete={deletePlaylist}
                onRemoveSong={removeFromPlaylist}
              />
            }
          />
          <Route path="/agregar" element={<AddSong onAdd={addSong} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
