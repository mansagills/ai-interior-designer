'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import StyleSelector from '@/components/StyleSelector';
import Spinner from '@/components/Spinner';
import ResultPanel from '@/components/ResultPanel';
import type { DesignResponse, SpaceType } from '@/types/openai';

const heroStats = [
  { label: 'Spaces refreshed', value: '4,200+' },
  { label: 'Avg. concept time', value: '< 2 min' },
  { label: 'Premium styles', value: '10 curated' },
];

const insightCopy: Record<SpaceType, { title: string; body: string }[]> = {
  interior: [
    { title: 'Flow & zoning', body: 'Call out how circulation improves and where to anchor hero pieces.' },
    { title: 'Material harmony', body: 'Specify surface pairings: flooring, millwork, textiles, and metal accents.' },
    { title: 'Lighting layers', body: 'Balance natural light, architectural lighting, and sculptural fixtures.' },
  ],
  exterior: [
    { title: 'Facade rhythm', body: 'Describe massing, cladding, and window proportions for curb appeal.' },
    { title: 'Landscape tiers', body: 'Reference planting palettes, hardscape textures, and outdoor living zones.' },
    { title: 'Evening drama', body: 'Add lighting cues for pathways, soffits, and focal trees to extend usability.' },
  ],
};

interface ErrorResponse {
  error: string;
}

export default function Home() {
  const [imageBase64, setImageBase64] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [additionalPreferences, setAdditionalPreferences] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<DesignResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [imageDescription, setImageDescription] = useState('');
  const [designPrompt, setDesignPrompt] = useState('');
  const [spaceType, setSpaceType] = useState<SpaceType>('interior');

  const isGenerateDisabled = !imageBase64 || !selectedStyle || !imageDescription || isLoading;

  const handleGenerateDesign = async () => {
    setError(null);
    setIsLoading(true);

    try {
      if (!imageBase64) {
        throw new Error('Please upload a reference photo');
      }
      if (!selectedStyle) {
        throw new Error('Please select a design style');
      }
      if (!imageDescription) {
        throw new Error('Please describe the space you are transforming');
      }

      const response = await fetch('/api/design', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageBase64,
          style: selectedStyle,
          additionalPreferences,
          imageDescription,
          designPrompt,
          spaceType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as ErrorResponse;
        throw new Error(errorData.error);
      }

      setResults(data as DesignResponse);
    } catch (apiError) {
      console.error('Error:', apiError);
      setError(apiError instanceof Error ? apiError.message : 'Failed to generate design. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setImageBase64('');
    setSelectedStyle('');
    setAdditionalPreferences('');
    setError(null);
    setDesignPrompt('');
    setImageDescription('');
    setSpaceType('interior');
  };

  return (
    <main className="min-h-screen bg-slate-950 pb-16">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900/70 p-6 text-white shadow-2xl sm:p-10">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-100">
            <span className="h-2 w-2 rounded-full bg-lime-400" />
            Live concept generator
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Transform interiors and exteriors with AI</h1>
              <p className="mt-4 text-lg text-slate-200">
                Upload a photo, choose a style, and receive detailed design direction plus photorealistic visualizations in minutes.
              </p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-slate-300">Powered by GPT-4o + DALL·E 3</p>
              <p className="text-2xl font-semibold text-white">Private beta</p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="text-sm text-slate-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="space-y-6 rounded-[32px] bg-white p-6 shadow-2xl sm:p-8">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Brief your space</p>
              <h2 className="text-2xl font-semibold text-slate-900">What are we redesigning?</h2>
              <p className="text-sm text-slate-500">Give the AI enough context to produce build-ready recommendations.</p>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-900">Scope</p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {(['interior', 'exterior'] as SpaceType[]).map((type) => {
                  const isActive = spaceType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSpaceType(type)}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                        isActive ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm' : 'border-slate-200 text-slate-600 hover:border-slate-400'
                      }`}
                    >
                      <span className="block text-base">{type === 'interior' ? 'Interior' : 'Exterior'}</span>
                      <span className="text-xs font-normal text-slate-500">
                        {type === 'interior' ? 'Rooms, suites, lobbies' : 'Facades, patios, entries'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="imageDescription" className="text-sm font-medium text-slate-900">
                Describe the space
              </label>
              <input
                type="text"
                id="imageDescription"
                value={imageDescription}
                onChange={(event) => setImageDescription(event.target.value)}
                placeholder="e.g., North-facing living room with original brick fireplace"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <FileUpload onImageUpload={setImageBase64} />

            <StyleSelector selectedStyle={selectedStyle} onStyleSelect={setSelectedStyle} />

            <div className="space-y-4">
              <div>
                <label htmlFor="preferences" className="text-sm font-medium text-slate-900">
                  Constraints or existing pieces
                </label>
                <textarea
                  id="preferences"
                  rows={3}
                  value={additionalPreferences}
                  onChange={(event) => setAdditionalPreferences(event.target.value)}
                  placeholder="Keep the walnut dining table, hide radiators, maintain ADA circulation..."
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label htmlFor="designPrompt" className="text-sm font-medium text-slate-900">
                  How should it feel?
                </label>
                <textarea
                  id="designPrompt"
                  rows={3}
                  value={designPrompt}
                  onChange={(event) => setDesignPrompt(event.target.value)}
                  placeholder="Gallery-like calm with smoked glass, brushed brass, and layered lighting."
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerateDesign}
              disabled={isGenerateDisabled}
              className="flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? <Spinner /> : 'Generate tailored concept'}
            </button>
            <p className="text-center text-xs text-slate-400">We never store your photos—everything stays on this device.</p>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 text-slate-100">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/70">Instant insight deck</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">What the AI will cover</h3>
              <ul className="mt-4 space-y-4">
                {insightCopy[spaceType].map((insight) => (
                  <li key={insight.title} className="rounded-2xl bg-white/5 p-4">
                    <p className="text-sm font-semibold text-white">{insight.title}</p>
                    <p className="mt-1 text-sm text-slate-200">{insight.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            {!results && (
              <div className="rounded-[32px] border border-white/10 bg-slate-900/40 p-6 text-slate-200">
                <p className="text-sm font-semibold uppercase tracking-wide text-white/60">How it works</p>
                <ol className="mt-4 space-y-3 text-sm">
                  <li>① Upload a clear reference photo of your space.</li>
                  <li>② Select the vibe to guide the transformation.</li>
                  <li>③ Share constraints and must-haves.</li>
                  <li>④ Receive a build-ready strategy and visualization.</li>
                </ol>
              </div>
            )}
          </div>
        </section>

        {results && (
          <section className="mt-10 space-y-6">
            <ResultPanel
              designSuggestions={results.designSuggestions}
              generatedImageUrls={results.generatedImageUrls}
              selectedStyle={selectedStyle}
              spaceType={spaceType}
              imageDescription={imageDescription}
              originalImage={imageBase64}
              additionalPreferences={additionalPreferences}
              designPrompt={designPrompt}
            />
            <button
              onClick={handleReset}
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/20"
            >
              Start a new brief
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
