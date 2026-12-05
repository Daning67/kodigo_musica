// Recorta la imagen en cuadrado y la reduce para que ocupe poco en localStorage
export default async function resizeImage(file, size = 300) {
  const image = await createImageBitmap(file);
  const side = Math.min(image.width, image.height);

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  canvas.getContext("2d").drawImage(
    image,
    (image.width - side) / 2, (image.height - side) / 2, side, side,
    0, 0, size, size
  );

  return canvas.toDataURL("image/jpeg", 0.8);
}
