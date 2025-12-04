import React from 'react';
import ReactMarkdown from 'react-markdown';
import Image from 'next/image';
import type { SpaceType } from '@/types/openai';

interface ResultPanelProps {
  designSuggestions: string;
  generatedImageUrls: string[];
  selectedStyle: string;
  spaceType: SpaceType;
  imageDescription: string;
  originalImage?: string;
  additionalPreferences?: string;
  designPrompt?: string;
}

const formatLabel = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const ResultPanel: React.FC<ResultPanelProps> = ({
  designSuggestions,
  generatedImageUrls,
  selectedStyle,
  spaceType,
  imageDescription,
  originalImage,
  additionalPreferences,
  designPrompt,
}) => {
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  return (
    <div className="rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-100">
      <div className="flex flex-wrap gap-3">
        <span className="rounded-full bg-slate-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          {formatLabel(spaceType)} concept
        </span>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
          Style · {formatLabel(selectedStyle)}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {imageDescription}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {originalImage && (
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Reference photo</p>
            <div className="mt-3 relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={originalImage}
                alt="Uploaded reference space"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
                priority
                unoptimized
              />
            </div>
          </div>
        )}
        <div className="rounded-2xl border border-slate-100 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Design brief</p>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="text-slate-500">What to transform</dt>
              <dd className="text-slate-900">{imageDescription}</dd>
            </div>
            {additionalPreferences && (
              <div>
                <dt className="text-slate-500">Constraints</dt>
                <dd className="text-slate-900">{additionalPreferences}</dd>
              </div>
            )}
            {designPrompt && (
              <div>
                <dt className="text-slate-500">Must-haves</dt>
                <dd className="text-slate-900">{designPrompt}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div className="mt-8 prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-700">
        <ReactMarkdown>{designSuggestions}</ReactMarkdown>
      </div>

      {generatedImageUrls.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="text-base font-semibold text-slate-900">AI concept renders</p>
            <p className="text-xs text-slate-500">Tap an image to view full size</p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {generatedImageUrls.map((url, index) => (
              <button
                key={url}
                type="button"
                className="group relative aspect-square overflow-hidden rounded-2xl border border-slate-100 bg-slate-100"
                onClick={() => setSelectedImage(url)}
              >
                <Image
                  src={url}
                  alt={`Generated design ${index + 1}`}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <span className="absolute right-3 top-3 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-slate-900 shadow">
                  View
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative h-full w-full max-w-5xl">
            <Image src={selectedImage} alt="Enlarged design" fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultPanel;
