'use client';

import { useState } from 'react';

interface DesignStyle {
  id: string;
  name: string;
  description: string;
  colors: string[];
  icon: React.ReactNode;
}

const designStyles: DesignStyle[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean lines, minimal ornamentation',
    colors: ['#1a1a1a', '#ffffff', '#d4d4d4'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    id: 'farmhouse',
    name: 'Farmhouse',
    description: 'Rustic charm with cozy comfort',
    colors: ['#8B7355', '#F5F5DC', '#DEB887'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Light, airy, and functional',
    colors: ['#ffffff', '#E8E4DF', '#B8A99A'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    description: 'Eclectic, colorful, and free-spirited',
    colors: ['#C4A484', '#D4A373', '#9B2335'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Raw materials, exposed elements',
    colors: ['#36454F', '#8B4513', '#C0C0C0'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Less is more, focus on essentials',
    colors: ['#ffffff', '#f5f5f5', '#333333'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
  },
  {
    id: 'coastal',
    name: 'Coastal',
    description: 'Relaxed, beach-inspired living',
    colors: ['#87CEEB', '#F5F5DC', '#2E8B57'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
      </svg>
    ),
  },
  {
    id: 'mid-century',
    name: 'Mid-Century',
    description: 'Retro elegance from the 50s & 60s',
    colors: ['#D2691E', '#DAA520', '#556B2F'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    description: 'Current trends, subtle elegance',
    colors: ['#2F4F4F', '#BC8F8F', '#708090'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    id: 'vintage',
    name: 'Vintage',
    description: 'Timeless pieces, nostalgic charm',
    colors: ['#8B4513', '#DAA520', '#F4A460'],
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

interface StyleSelectorProps {
  onStyleSelect: (style: string) => void;
}

export default function StyleSelector({ onStyleSelect }: StyleSelectorProps) {
  const [selectedStyle, setSelectedStyle] = useState<string>('');

  const handleSelect = (styleId: string) => {
    setSelectedStyle(styleId);
    onStyleSelect(styleId);
  };

  return (
    <div className="w-full">
      <label className="label">
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
          Choose Your Style
        </span>
      </label>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {designStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => handleSelect(style.id)}
            className={`
              group relative p-4 rounded-xl text-left transition-all duration-300 ease-out
              ${selectedStyle === style.id 
                ? 'bg-white ring-2 ring-terracotta-400 shadow-soft-lg scale-[1.02]' 
                : 'bg-white/50 border border-sand-200 hover:bg-white hover:border-sand-300 hover:shadow-soft'
              }
            `}
          >
            {/* Selection indicator */}
            {selectedStyle === style.id && (
              <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-terracotta-500 rounded-full flex items-center justify-center animate-scale-in">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
            
            {/* Icon */}
            <div className={`
              w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors duration-300
              ${selectedStyle === style.id ? 'bg-terracotta-100 text-terracotta-600' : 'bg-sand-100 text-slate-600 group-hover:bg-sand-200'}
            `}>
              {style.icon}
            </div>
            
            {/* Style name */}
            <h3 className={`
              font-medium text-sm mb-1 transition-colors duration-300
              ${selectedStyle === style.id ? 'text-terracotta-700' : 'text-slate-800'}
            `}>
              {style.name}
            </h3>
            
            {/* Description */}
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {style.description}
            </p>
            
            {/* Color palette */}
            <div className="flex gap-1 mt-3">
              {style.colors.map((color, i) => (
                <div 
                  key={i}
                  className="w-4 h-4 rounded-full border border-sand-300/50 shadow-sm"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </button>
        ))}
      </div>
      
      {/* Selected style display */}
      {selectedStyle && (
        <div className="mt-4 p-3 bg-olive-50 border border-olive-200 rounded-xl flex items-center gap-3 animate-fade-in">
          <div className="w-8 h-8 bg-olive-100 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-olive-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-olive-800">
              {designStyles.find(s => s.id === selectedStyle)?.name} style selected
            </p>
            <p className="text-xs text-olive-600">
              {designStyles.find(s => s.id === selectedStyle)?.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
