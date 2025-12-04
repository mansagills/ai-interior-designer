'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';

interface FileUploadProps {
  onImageUpload: (base64Image: string) => void;
}

export default function FileUpload({ onImageUpload }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = useCallback((file: File) => {
    setIsUploading(true);
    
    // Create preview URL
    const preview = URL.createObjectURL(file);
    setPreviewUrl(preview);

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      onImageUpload(base64String);
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  }, [onImageUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp')) {
      handleFile(file);
    }
  }, [handleFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp')) {
      handleFile(file);
    }
  }, [handleFile]);

  const clearImage = () => {
    setPreviewUrl(null);
    onImageUpload('');
  };

  return (
    <div className="w-full">
      <label className="label">
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Upload Your Space
        </span>
      </label>
      
      <div
        className={`
          relative w-full aspect-[4/3] rounded-2xl overflow-hidden transition-all duration-300 ease-out
          ${previewUrl 
            ? 'ring-2 ring-olive-400 ring-offset-2 ring-offset-sand-50' 
            : isDragging 
              ? 'ring-2 ring-terracotta-400 ring-offset-2 ring-offset-sand-50 bg-terracotta-50' 
              : 'bg-gradient-to-br from-sand-100 to-sand-200 hover:from-sand-200 hover:to-sand-300'
          }
          ${!previewUrl && 'border-2 border-dashed border-sand-400 hover:border-terracotta-400'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isUploading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-3 border-terracotta-200 border-t-terracotta-500 rounded-full animate-spin" />
              <span className="text-sm font-medium text-slate-600">Processing image...</span>
            </div>
          </div>
        )}

        {previewUrl ? (
          <div className="relative w-full h-full group">
            <Image
              src={previewUrl}
              alt="Uploaded room preview"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            />
            
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Action buttons */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <span className="text-white text-sm font-medium px-3 py-1.5 bg-black/30 backdrop-blur-sm rounded-full">
                ✓ Image uploaded
              </span>
              <button
                onClick={clearImage}
                className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm text-slate-700 rounded-full text-sm font-medium shadow-lg hover:bg-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Remove
              </button>
            </div>
          </div>
        ) : (
          <label htmlFor="file-upload" className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer p-8">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            
            <div className={`
              w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300
              ${isDragging ? 'bg-terracotta-100 scale-110' : 'bg-white shadow-soft'}
            `}>
              <svg 
                className={`w-10 h-10 transition-colors duration-300 ${isDragging ? 'text-terracotta-500' : 'text-sand-500'}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={1.5} 
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" 
                />
              </svg>
            </div>
            
            <div className="text-center">
              <p className={`text-lg font-medium transition-colors duration-300 ${isDragging ? 'text-terracotta-600' : 'text-slate-700'}`}>
                {isDragging ? 'Drop your image here' : 'Drag & drop your room photo'}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                or <span className="text-terracotta-500 font-medium hover:text-terracotta-600">browse files</span>
              </p>
              <p className="text-xs text-slate-400 mt-3">
                Supports JPG, PNG, WebP • Max 10MB
              </p>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-sand-400/50 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-sand-400/50 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-sand-400/50 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-sand-400/50 rounded-br-lg" />
          </label>
        )}
      </div>
    </div>
  );
}
