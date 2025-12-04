'use client';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function Spinner({ size = 'md', text }: SpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-8 h-8',
  };

  return (
    <span className="inline-flex items-center gap-2">
      <svg 
        className={`${sizeClasses[size]} animate-spin text-current`} 
        fill="none" 
        viewBox="0 0 24 24"
      >
        <circle 
          className="opacity-25" 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          strokeWidth="3"
        />
        <path 
          className="opacity-75" 
          fill="currentColor" 
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {text && <span>{text}</span>}
    </span>
  );
}

// Enhanced loading component for full-page or section loading
export function LoadingOverlay({ message = 'Generating your design...' }) {
  return (
    <div className="fixed inset-0 bg-sand-50/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center p-8 max-w-md">
        {/* Animated logo/icon */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-4 border-sand-200" />
          
          {/* Spinning gradient ring */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-terracotta-500 border-r-terracotta-300 animate-spin" style={{ animationDuration: '1.5s' }} />
          
          {/* Inner icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-10 h-10 text-terracotta-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
        
        {/* Message */}
        <h3 className="font-serif text-xl text-slate-800 mb-2">{message}</h3>
        <p className="text-slate-500 text-sm">This may take a moment...</p>
        
        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          <span className="w-2 h-2 bg-terracotta-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-terracotta-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 bg-terracotta-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}

// Skeleton loading for content placeholders
export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-sand-200 rounded-lg animate-pulse ${className}`} />
  );
}

// Card skeleton for loading states
export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-sand-200 p-6 space-y-4">
      <Skeleton className="h-48 w-full rounded-xl" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
