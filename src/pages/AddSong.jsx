import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import { genres } from "../data/songs";

// Rechaza campos vacíos o que solo tengan espacios
const notEmpty = (value) => value.trim() !== "" || "Este campo es requerido";

export default function AddSong({ onAdd }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    onAdd({
      title: data.title.trim(),
      artist: data.artist.trim(),
      genre: data.genre,
    });
    navigate("/biblioteca");
  };

  return (
    <section>
      <h1 className="page-title">Agregar canción</h1>

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField id="title" label="Título" error={errors.title}>
          <input id="title" placeholder="Ej. Luces de Neón" {...register("title", { validate: notEmpty })} />
        </FormField>

        <FormField id="artist" label="Artista" error={errors.artist}>
          <input id="artist" placeholder="Ej. Nova" {...register("artist", { validate: notEmpty })} />
        </FormField>

        <FormField id="genre" label="Género" error={errors.genre}>
          <select id="genre" {...register("genre", { required: "Selecciona un género" })}>
            <option value="">Selecciona un género</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </FormField>

        <button type="submit" className="btn">Guardar canción</button>
      </form>
    </section>
  );
}
