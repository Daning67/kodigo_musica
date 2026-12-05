export const genres = ["Pop", "Rock", "Indie", "Urbano", "Electrónica"];

export const initialSongs = [
  { id: "1", title: "Luces de Neón", artist: "Nova", genre: "Pop" },
  { id: "2", title: "Marea Baja", artist: "Costa Sur", genre: "Indie" },
  { id: "3", title: "Ruta 503", artist: "Los Volcanes", genre: "Rock" },
  { id: "4", title: "Medianoche", artist: "Kira Sol", genre: "Urbano" },
  { id: "5", title: "Órbita", artist: "Pixel Club", genre: "Electrónica" },
  { id: "6", title: "Café y Lluvia", artist: "Mara Luna", genre: "Indie" },
];

// Las canciones nuevas usan una portada genérica
export const getCover = (id) => {
  const hasCover = initialSongs.some((song) => song.id === id);
  return `/covers/${hasCover ? id : "default"}.svg`;
};
