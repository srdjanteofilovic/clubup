"use client";

import useImagePreview from "@/app/_hooks/ImagePreview";
import { ImagePlus, PenBox, Trash } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import ImageCropper from "./ImageCropper";

type ImageUploadProps = {
  value?: File;
  onChange: (file: File | undefined) => void;
  error?: string;
};

function ImageUpload({ value, onChange, error }: ImageUploadProps) {
  const [isEditing, setIsEditing] = useState(false);
  const preview = useImagePreview(value);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    onChange(file);
    e.target.value = "";
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <label className="text-sm font-semibold text-slate-700">
        Profilna slika
      </label>

      {/* Profile image */}
      <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-md">
        {preview ? (
          <Image
            src={preview}
            alt="Profile preview"
            fill
            unoptimized
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ImagePlus className="h-12 w-12 text-slate-300" />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center gap-3">
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-600">
          <ImagePlus size={17} />
          {preview ? "Promijeni sliku" : "Izaberi sliku"}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>

        {preview && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChange(undefined)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
            >
              <Trash size={15} />
              Obriši
            </button>

            <span className="h-4 w-px bg-slate-200" />

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
            >
              <PenBox size={15} />
              Uredi
            </button>
          </div>
        )}
      </div>

      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      {isEditing && preview && (
        <ImageCropper
          image={preview}
          onCancel={() => setIsEditing(false)}
          onSave={(file) => {
            onChange(file);
            setIsEditing(false);
          }}
        />
      )}
    </div>
  );
}

export default ImageUpload;
