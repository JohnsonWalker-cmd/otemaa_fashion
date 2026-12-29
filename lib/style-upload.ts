export const styleUpload = {
  folder: "styles/",
  allowedTypes: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"],
  maxBytes: 3 * 1024 * 1024,
  maxPhotos: 3,
  keepForDays: 60,
  endpoint: "/api/style-upload",
};

const MAX_DIMENSION = 1600;

export async function shrinkImage(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82),
    );
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}
