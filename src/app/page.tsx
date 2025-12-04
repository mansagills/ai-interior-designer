'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import StyleSelector from '@/components/StyleSelector';
import Spinner, { LoadingOverlay } from '@/components/Spinner';
import ResultPanel from '@/components/ResultPanel';

interface DesignResponse {
  designSuggestions: string;
  generatedImageUrls: string[];
}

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

  const handleGenerateDesign = async () => {
    setError(null);
    setIsLoading(true);

    try {
      // Validate required fields
      if (!imageBase64) {
        throw new Error('Please upload an image of your space');
      }
      if (!selectedStyle) {
        throw new Error('Please select a design style');
      }
      if (!imageDescription) {
        throw new Error('Please describe the type of room');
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
          designPrompt
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as ErrorResponse;
        throw new Error(errorData.error);
      }

      setResults(data as DesignResponse);
    } catch (error) {
      console.error('Error:', error);
      setError(error instanceof Error ? error.message : 'Failed to generate design. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartOver = () => {
    setResults(null);
    setImageBase64('');
    setSelectedStyle('');
    setAdditionalPreferences('');
    setImageDescription('');
    setDesignPrompt('');
    setError(null);
  };

  const isFormValid = imageBase64 && selectedStyle && imageDescription;

  return (
    <>
      {isLoading && <LoadingOverlay message="Creating your dream design..." />}
      
      <main className="min-h-screen bg-gradient-warm">
        {/* Decorative background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-terracotta-200/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-80 h-80 bg-olive-200/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 right-1/4 w-72 h-72 bg-sand-300/30 rounded-full blur-3xl" />
        </div>

        {/* Header */}
        <header className="relative pt-8 pb-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <nav className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-terracotta-500 rounded-xl flex items-center justify-center shadow-soft">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <span className="font-serif text-xl text-slate-800">Roomvision</span>
              </div>
              
              {results && (
                <button
                  onClick={handleStartOver}
                  className="btn-ghost"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Design
                </button>
              )}
            </nav>
          </div>
        </header>

        {/* Main content */}
        <div className="relative px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-6xl mx-auto">
            
            {!results ? (
              <>
                {/* Hero section */}
                <div className="text-center mb-12 animate-fade-in-down">
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-900 mb-4 tracking-tight">
                    Reimagine Your Space
                  </h1>
                  <p className="text-lg text-slate-600 max-w-2xl mx-auto text-balance">
                    Upload a photo of any room and let AI transform it with professional interior design suggestions tailored to your style.
                  </p>
                </div>

                {/* Form card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft-lg border border-sand-200/50 p-6 sm:p-8 lg:p-10 animate-fade-in-up">
                  {/* Progress indicator */}
                  <div className="flex items-center justify-center gap-2 mb-10">
                    <div className={`flex items-center gap-2 ${imageBase64 ? 'text-olive-600' : 'text-slate-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${imageBase64 ? 'bg-olive-100 text-olive-700' : 'bg-slate-100 text-slate-500'}`}>
                        {imageBase64 ? (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : '1'}
                      </div>
                      <span className="text-sm font-medium hidden sm:inline">Upload</span>
                    </div>
                    <div className={`w-12 h-0.5 ${imageBase64 ? 'bg-olive-300' : 'bg-slate-200'}`} />
                    <div className={`flex items-center gap-2 ${selectedStyle ? 'text-olive-600' : 'text-slate-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${selectedStyle ? 'bg-olive-100 text-olive-700' : 'bg-slate-100 text-slate-500'}`}>
                        {selectedStyle ? (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : '2'}
                      </div>
                      <span className="text-sm font-medium hidden sm:inline">Style</span>
                    </div>
                    <div className={`w-12 h-0.5 ${selectedStyle ? 'bg-olive-300' : 'bg-slate-200'}`} />
                    <div className={`flex items-center gap-2 ${imageDescription ? 'text-olive-600' : 'text-slate-400'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${imageDescription ? 'bg-olive-100 text-olive-700' : 'bg-slate-100 text-slate-500'}`}>
                        {imageDescription ? (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : '3'}
                      </div>
                      <span className="text-sm font-medium hidden sm:inline">Details</span>
                    </div>
                  </div>

                  <div className="space-y-8">
                    {/* Room type input */}
                    <div className="space-y-2">
                      <label htmlFor="imageDescription" className="label">
                        <span className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          What type of room is this?
                        </span>
                      </label>
                      <input
                        type="text"
                        id="imageDescription"
                        value={imageDescription}
                        onChange={(e) => setImageDescription(e.target.value)}
                        placeholder="e.g., Living room, Kitchen, Bedroom, Home office..."
                        className="input-field"
                        required
                      />
                    </div>
                    
                    {/* File upload */}
                    <FileUpload onImageUpload={setImageBase64} />
                    
                    {/* Style selector */}
                    <StyleSelector onStyleSelect={setSelectedStyle} />
                    
                    {/* Design vision input */}
                    <div className="space-y-2">
                      <label htmlFor="designPrompt" className="label">
                        <span className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          Describe your vision
                          <span className="text-slate-400 font-normal">(optional)</span>
                        </span>
                      </label>
                      <textarea
                        id="designPrompt"
                        value={designPrompt}
                        onChange={(e) => setDesignPrompt(e.target.value)}
                        placeholder="What specific elements would you like to see? E.g., 'Large windows with natural light, warm wood tones, cozy reading nook, indoor plants...'"
                        className="input-field resize-none"
                        rows={3}
                      />
                    </div>

                    {/* Additional preferences - collapsible */}
                    <details className="group">
                      <summary className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors">
                        <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        Additional preferences
                      </summary>
                      <div className="mt-4">
                        <textarea
                          id="preferences"
                          rows={3}
                          value={additionalPreferences}
                          onChange={(e) => setAdditionalPreferences(e.target.value)}
                          className="input-field resize-none"
                          placeholder="Budget constraints, specific colors to avoid, functionality requirements..."
                        />
                      </div>
                    </details>

                    {/* Error message */}
                    {error && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-xl animate-fade-in">
                        <div className="flex gap-3">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-red-800">Something went wrong</h3>
                            <p className="mt-1 text-sm text-red-700">{error}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Submit button */}
                    <button
                      onClick={handleGenerateDesign}
                      disabled={isLoading || !isFormValid}
                      className="btn-primary w-full py-4 text-lg"
                    >
                      {isLoading ? (
                        <Spinner text="Generating..." />
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                          Generate Design
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Feature highlights */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <div className="w-14 h-14 bg-terracotta-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-7 h-7 text-terracotta-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-lg text-slate-900 mb-2">AI Visualization</h3>
                    <p className="text-slate-600 text-sm">See photorealistic renders of your redesigned space</p>
                  </div>
                  <div className="text-center p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <div className="w-14 h-14 bg-olive-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-7 h-7 text-olive-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-lg text-slate-900 mb-2">10+ Design Styles</h3>
                    <p className="text-slate-600 text-sm">From modern minimalist to cozy farmhouse</p>
                  </div>
                  <div className="text-center p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <div className="w-14 h-14 bg-sand-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-7 h-7 text-sand-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-lg text-slate-900 mb-2">Expert Suggestions</h3>
                    <p className="text-slate-600 text-sm">Detailed recommendations for furniture and decor</p>
                  </div>
                </div>
              </>
            ) : (
              /* Results view */
              <div className="animate-fade-in-up">
                <ResultPanel
                  designSuggestions={results.designSuggestions}
                  generatedImageUrls={results.generatedImageUrls}
                  originalImage={imageBase64}
                />
                
                {/* Action buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleStartOver}
                    className="btn-secondary"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Start New Design
                  </button>
                  <button
                    onClick={() => {
                      setResults(null);
                      setDesignPrompt('');
                    }}
                    className="btn-primary"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Refine This Design
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="relative py-8 px-4 border-t border-sand-200 bg-white/50">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>Powered by</span>
              <span className="font-medium text-slate-700">OpenAI</span>
            </div>
            <p className="text-sm text-slate-500">
              © 2024 Roomvision. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
