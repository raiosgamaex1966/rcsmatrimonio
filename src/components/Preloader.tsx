import React from 'react';

interface PreloaderProps {
  text?: string;
  fullScreen?: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({
  text = 'Carregando...',
  fullScreen = true
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-background text-foreground transition-all duration-300 ${
        fullScreen
          ? 'fixed inset-0 z-50 h-screen w-screen'
          : 'min-h-[70vh] w-full flex-1'
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Pulsing Outer Glow Ring */}
        <div className="absolute w-20 h-20 rounded-full bg-primary/20 animate-ping opacity-60" />
        
        {/* Soft Glowing Circle Backdrop */}
        <div className="absolute w-16 h-16 rounded-full bg-primary/10 backdrop-blur-xs animate-pulse" />

        {/* Central App Icon with Pulse & Scale */}
        <img
          src="/icon.png"
          alt="RCS Matrimônio"
          className="relative w-12 h-12 object-contain drop-shadow-md transition-transform animate-pulse"
        />
      </div>

      {text && (
        <div className="flex flex-col items-center gap-1 mt-2">
          <span className="font-serif italic text-primary text-base font-semibold tracking-wide">
            RCS Matrimônio
          </span>
          <span className="text-xs text-muted-foreground font-medium animate-pulse">
            {text}
          </span>
        </div>
      )}
    </div>
  );
};
