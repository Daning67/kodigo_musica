import { useForm } from "react-hook-form";
import FormField from "../components/FormField";

export default function Playlists({ songs, playlists, onCreate, onDelete, onRemoveSong }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = ({ name }) => {
    onCreate(name.trim());
    reset();
  };

  return (
    <section>
      <h1 className="page-title">Playlists</h1>

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField id="name" label="Nombre de la playlist" error={errors.name}>
          <input
            id="name"
            placeholder="Ej. Para estudiar"
            {...register("name", {
              validate: (value) => value.trim() !== "" || "Este campo es requerido",
            })}
          />
        </FormField>
        <button type="submit" className="btn">Crear playlist</button>
      </form>

      {playlists.length === 0 && <p className="empty">Aún no tienes playlists.</p>}

      {playlists.map((playlist) => (
        <article className="playlist" key={playlist.id}>
          <h2>{playlist.name}</h2>

          {playlist.songIds.length === 0 ? (
            <p className="card-artist">Agrega canciones desde la Biblioteca.</p>
          ) : (
            <ul>
              {songs
                .filter((song) => playlist.songIds.includes(song.id))
                .map((song) => (
                  <li key={song.id}>
                    <span>{song.title} · {song.artist}</span>
                    <button type="button" className="btn-delete" onClick={() => onRemoveSong(playlist.id, song.id)}>
                      Quitar
                    </button>
                  </li>
                ))}
            </ul>
          )}

          <button type="button" className="btn-delete" onClick={() => onDelete(playlist.id)}>
            Eliminar playlist
          </button>
        </article>
      ))}
    </section>
  );
}
