"use client";

import { upload } from "@vercel/blob/client";
import Image from "next/image";
import type { ChangeEvent, Dispatch, SetStateAction } from "react";
import { CloseIcon } from "@/components/icons";
import { shrinkImage, styleUpload } from "@/lib/style-upload";

export type StylePhoto = {
  id: string;
  name: string;
  preview: string;
  status: "uploading" | "done" | "error";
  url?: string;
};

type StylePhotoPickerProps = {
  photos: StylePhoto[];
  setPhotos: Dispatch<SetStateAction<StylePhoto[]>>;
};

function extensionFor(type: string) {
  if (type === "image/jpeg") return "jpg";
  return type.split("/")[1] || "jpg";
}

export function StylePhotoPicker({ photos, setPhotos }: StylePhotoPickerProps) {
  const room = styleUpload.maxPhotos - photos.length;

  function update(id: string, changes: Partial<StylePhoto>) {
    setPhotos((current) =>
      current.map((photo) => (photo.id === id ? { ...photo, ...changes } : photo)),
    );
  }

  function remove(photo: StylePhoto) {
    URL.revokeObjectURL(photo.preview);
    setPhotos((current) => current.filter((item) => item.id !== photo.id));
  }

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).slice(0, room);
    event.target.value = "";
    if (files.length === 0) return;

    const added = files.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: file.name,
      preview: URL.createObjectURL(file),
      status: "uploading" as const,
    }));
    setPhotos((current) => [...current, ...added]);

    await Promise.all(
      files.map(async (file, index) => {
        const { id } = added[index];
        try {
          const image = await shrinkImage(file);
          if (image.size > styleUpload.maxBytes) throw new Error("Photo is too large.");
          const type = image.type || file.type;
          const result = await upload(`${styleUpload.folder}style.${extensionFor(type)}`, image, {
            access: "public",
            handleUploadUrl: styleUpload.endpoint,
            contentType: type,
          });
          update(id, { status: "done", url: result.url });
        } catch {
          update(id, { status: "error" });
        }
      }),
    );
  }

  return (
    <div>
      <label htmlFor="stylePhotos" className="block font-semibold text-navy-900">
        Photos of the style you want
      </label>
      <p id="stylePhotosHint" className="mt-1 text-sm text-ink/75">
        Add up to {styleUpload.maxPhotos} pictures. They&apos;re only used for your order and are
        deleted automatically after {styleUpload.keepForDays} days.
      </p>

      {photos.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-3">
          {photos.map((photo) => (
            <li key={photo.id} className="relative w-24">
              <Image
                src={photo.preview}
                alt={`Style photo: ${photo.name}`}
                width={96}
                height={128}
                unoptimized
                className={`h-32 w-24 rounded-lg object-cover ${photo.status === "uploading" ? "opacity-50" : ""}`}
              />
              <p
                className={`mt-1 text-xs font-medium ${photo.status === "error" ? "text-red-700" : "text-ink/75"}`}
              >
                {photo.status === "uploading" && "Uploading…"}
                {photo.status === "done" && "Added"}
                {photo.status === "error" && "Upload failed"}
              </p>
              <button
                type="button"
                onClick={() => remove(photo)}
                className="absolute -top-2 -right-2 inline-flex size-8 items-center justify-center rounded-full bg-navy-900 text-cream shadow"
              >
                <CloseIcon className="size-4" />
                <span className="sr-only">Remove {photo.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {room > 0 && (
        <label className="mt-3 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border-2 border-dashed border-navy-900/40 px-5 font-semibold text-navy-900 hover:border-navy-900 has-focus-visible:outline-3 has-focus-visible:outline-gold-400">
          {photos.length === 0 ? "Add photos" : "Add another photo"}
          <input
            id="stylePhotos"
            type="file"
            accept="image/*"
            multiple
            aria-describedby="stylePhotosHint"
            onChange={handleChange}
            className="sr-only"
          />
        </label>
      )}

      <p role="status" className="mt-2 text-sm text-ink/75">
        {photos.some((photo) => photo.status === "error") &&
          "Some photos couldn't upload. Remove them and try again, or send them in WhatsApp after the chat opens."}
      </p>
    </div>
  );
}
