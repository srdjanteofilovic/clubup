"use client";
import { createPortal } from "react-dom";
import { useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import getCroppedImage from "@/app/utils/getCroppedImage";

type ImageCropperProps = {
  image: string;
  onCancel: () => void;
  onSave: (file: File) => void;
};

function ImageCropper({ image, onCancel, onSave }: ImageCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  async function handleSave() {
    if (!croppedAreaPixels) return;

    const blob = await getCroppedImage(image, croppedAreaPixels);

    const file = new File([blob], "profile-picture.jpg", {
      type: "image/jpeg",
    });

    onSave(file);
  }

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold">Uredi profilnu sliku</h2>

        <div className="relative h-80 w-full overflow-hidden rounded-lg bg-black">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, croppedPixels) =>
              setCroppedAreaPixels(croppedPixels)
            }
          />
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium">Zumiranje</label>

          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border px-4 py-2 cursor-pointer hover:bg-gray-100 transition-all duration-300"
          >
            Odustani
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-primary-600 px-4 py-2 text-white cursor-pointer  hover:bg-primary-700 transition-all duration-300"
          >
            Sačuvaj
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ImageCropper;
