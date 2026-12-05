export const genres = ["Pop", "Rock", "Indie", "Urbano", "Electrónica"];

export const initialSongs = [
  { id: "1", title: "Luces de Neón", artist: "Nova", genre: "Pop" },
  { id: "2", title: "Marea Baja", artist: "Costa Sur", genre: "Indie" },
  { id: "3", title: "Ruta 503", artist: "Los Volcanes", genre: "Rock" },
  { id: "4", title: "Medianoche", artist: "Kira Sol", genre: "Urbano" },
  { id: "5", title: "Órbita", artist: "Pixel Club", genre: "Electrónica" },
  { id: "6", title: "Café y Lluvia", artist: "Mara Luna", genre: "Indie" },
];

// Usa la foto elegida; si no hay, la portada ilustrada o la genérica
export const getCover = (song) => {
  if (song.cover) return song.cover;
  const hasCover = initialSongs.some((initial) => initial.id === song.id);
  return `/covers/${hasCover ? song.id : "default"}.svg`;
};
