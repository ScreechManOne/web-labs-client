import { useEffect, useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';
import { Button } from './Button';

async function cropToBlob(src: string, area: Area): Promise<Blob> {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = area.width;
  canvas.height = area.height;
  canvas
    .getContext('2d')!
    .drawImage(image, area.x, area.y, area.width, area.height, 0, 0, area.width, area.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Не вдалося обрізати'))), 'image/png')
  );
}

/** Вибір зображення → попередній перегляд → обрізання → передача Blob у onUpload */
export function ImageUpload({
  onUpload,
  isLoading,
}: {
  onUpload: (blob: Blob) => void;
  isLoading?: boolean;
}) {
  const [src, setSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);

  useEffect(
    () => () => {
      if (src) URL.revokeObjectURL(src);
    },
    [src]
  );

  return (
    <div className="space-y-3">
      <input
        type="file"
        accept="image/png,image/jpeg,image/gif"
        aria-label="Оберіть зображення"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) setSrc(URL.createObjectURL(file));
        }}
      />
      {src && (
        <>
          <div className="relative h-64 w-full overflow-hidden rounded-xl bg-gray-900">
            <Cropper
              image={src}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, px) => setArea(px)}
            />
          </div>
          <label className="flex items-center gap-3 text-sm">
            Масштаб
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            />
          </label>
          <Button
            isLoading={isLoading}
            disabled={!area}
            onClick={async () => area && onUpload(await cropToBlob(src, area))}
          >
            Обрізати й завантажити
          </Button>
        </>
      )}
    </div>
  );
}
