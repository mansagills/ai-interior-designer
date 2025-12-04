import { useState, useCallback, useRef, useEffect } from 'react';
import type { ChangeEvent, DragEvent, KeyboardEvent } from 'react';

interface FileUploadProps {
  onImageUpload: (base64Image: string) => void;
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png'];

const formatFileSize = (bytes: number) => {
  if (!bytes) return '0 KB';
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(1)} ${sizes[i]}`;
};

export default function FileUpload({ onImageUpload }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileMeta, setFileMeta] = useState<{ name: string; size: string } | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const processFile = useCallback(
    (file: File) => {
      if (!ACCEPTED_TYPES.includes(file.type)) {
        setUploadError('Please upload a JPG or PNG image');
        return;
      }

      setUploadError(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      const nextPreview = URL.createObjectURL(file);
      setPreviewUrl(nextPreview);
      setFileMeta({ name: file.name, size: formatFileSize(file.size) });

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onImageUpload(base64String);
      };
      reader.readAsDataURL(file);
    },
    [onImageUpload, previewUrl]
  );

  const handleDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragging(false);
      const file = event.dataTransfer.files[0];
      if (file) {
        processFile(file);
      }
    },
    [processFile]
  );

  const handleFileSelect = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        processFile(file);
      }
    },
    [processFile]
  );

  const clearUpload = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setFileMeta(null);
    setUploadError(null);
    onImageUpload('');
  };

  const triggerFileDialog = () => {
    inputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <div
        className={`relative flex h-56 w-full cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed transition ${
          isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-white'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileDialog}
        role="button"
        tabIndex={0}
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          if (event.key === 'Enter' || event.key === ' ') {
            triggerFileDialog();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          capture="environment"
          onChange={handleFileSelect}
          className="hidden"
        />

        {previewUrl ? (
          <div className="relative h-full w-full overflow-hidden rounded-2xl">
            <img src={previewUrl} alt="Uploaded reference" className="h-full w-full object-cover" />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-black/60 p-3 text-white backdrop-blur">
              <p className="text-sm font-semibold leading-tight">{fileMeta?.name}</p>
              <div className="mt-1 flex items-center justify-between text-xs text-slate-200">
                <span>{fileMeta?.size}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      triggerFileDialog();
                    }}
                    className="rounded-full bg-white/10 px-2 py-1 text-xs font-semibold text-white"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      clearUpload();
                    }}
                    className="rounded-full bg-white/10 px-2 py-1 text-xs font-semibold text-white"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path d="M12 5.5a3 3 0 1 0-3 3A3 3 0 0 0 12 5.5Zm0-2a5 5 0 1 1-5 5 5 5 0 0 1 5-5Zm-9 16.75a7 7 0 0 1 14 0 1.25 1.25 0 0 1-2.5 0 4.5 4.5 0 0 0-9 0 1.25 1.25 0 0 1-2.5 0Z" />
              </svg>
            </div>
            <p className="text-base font-semibold text-slate-900">Tap to upload or drag & drop</p>
            <p className="mt-1 text-sm text-slate-500">
              High-resolution JPG or PNG · 10 MB max · Natural light preferred
            </p>
          </div>
        )}
      </div>

      {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}
      {!previewUrl && (
        <p className="text-xs text-slate-500">
          Tip: Stand back, capture the full scene, and keep vertical lines straight for the most
          accurate redesign.
        </p>
      )}
    </div>
  );
}
