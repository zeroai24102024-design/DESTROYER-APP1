import React, { useState, useEffect } from 'react';
import { GeneratedImage as GeneratedImageType } from '../types';
import { ArrowDownTrayIcon, ArrowsPointingOutIcon } from '@heroicons/react/24/outline';

interface GeneratedImageProps {
  image: GeneratedImageType | null;
  loading: boolean;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ image, loading }) => {
  const [progress, setProgress] = useState(0);
  const [hue, setHue] = useState(0);

  // Loading Progress Simulation
  useEffect(() => {
    if (loading) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return prev; // Stall at 90% until complete
          // Add random increment between 1 and 5
          return prev + Math.floor(Math.random() * 5) + 1;
        });
      }, 200);
      return () => clearInterval(interval);
    } else {
      setProgress(100);
    }
  }, [loading]);

  // RGB Cycle (Every 1 second)
  useEffect(() => {
    const interval = setInterval(() => {
      setHue((prev) => (prev + 45) % 360);
    }, 1000); // Changes every 1 second
    return () => clearInterval(interval);
  }, []);

  const rgbColor = `hsl(${hue}, 100%, 50%)`;

  const handleDownload = () => {
    if (image) {
      const link = document.createElement('a');
      link.href = image.url;
      link.download = `destroyer-${image.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (loading) {
    return (
      <div className="w-full h-96 md:h-[600px] bg-neutral-800/50 rounded-2xl border border-neutral-700 flex flex-col items-center justify-center relative overflow-hidden uppercase">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-700/20 via-transparent to-transparent animate-pulse" />
        
        {/* Progress Display */}
        <div className="z-10 flex flex-col items-center">
            <div 
                className="text-8xl font-black font-mono transition-colors duration-1000 drop-shadow-2xl"
                style={{ color: rgbColor, textShadow: `0 0 30px ${rgbColor}40` }}
            >
                {progress}%
            </div>
            
            <div className="w-64 h-1.5 bg-neutral-800 mt-6 rounded-full overflow-hidden border border-neutral-700">
                <div 
                    className="h-full transition-all duration-300 ease-out shadow-[0_0_15px_currentColor]"
                    style={{ width: `${progress}%`, backgroundColor: rgbColor }}
                />
            </div>
            
            <p 
                className="font-mono text-sm tracking-[0.3em] uppercase mt-6 font-bold transition-colors duration-1000"
                style={{ color: rgbColor }}
            >
                INITIALIZING DESTROYER PROTOCOL...
            </p>
        </div>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="w-full h-96 md:h-[600px] bg-neutral-800/30 rounded-2xl border border-neutral-700/50 flex flex-col items-center justify-center text-neutral-500 uppercase">
        <ArrowsPointingOutIcon className="w-16 h-16 mb-4 opacity-20" />
        <p className="font-light tracking-wide">AWAITING TARGET PARAMETERS</p>
      </div>
    );
  }

  return (
    <div className="w-full h-auto bg-black rounded-2xl border border-neutral-800 overflow-hidden relative group flex flex-col uppercase">
      <div className="relative flex-1 bg-neutral-900 min-h-[400px]">
        <img 
            src={image.url} 
            alt={image.prompt} 
            className="w-full h-full object-contain max-h-[700px] mx-auto"
        />
        {/* WATERMARK */}
        <div className="absolute bottom-4 right-4 text-white/40 font-black text-2xl tracking-[0.2em] pointer-events-none select-none drop-shadow-lg z-10 border-2 border-white/20 px-2 mix-blend-overlay">
            ARIF VAI
        </div>
      </div>
      
      {/* Control Bar */}
      <div className="bg-neutral-900 border-t border-neutral-800 p-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="max-w-full md:max-w-[70%]">
            <p className="text-white text-sm line-clamp-1 font-medium">{image.prompt}</p>
            <p className="text-neutral-500 text-xs font-mono">{image.aspectRatio}</p>
        </div>
        
        <button 
          onClick={handleDownload}
          className="px-6 py-2 bg-neutral-950 text-white rounded-lg transition-all duration-1000 shadow-lg font-bold uppercase tracking-wider text-xs flex items-center gap-2 hover:bg-neutral-900"
          style={{ 
              border: `2px solid ${rgbColor}`,
              color: rgbColor,
              boxShadow: `0 0 15px -5px ${rgbColor}`
          }}
          title="Download Image"
        >
          <ArrowDownTrayIcon className="w-4 h-4" />
          Download
        </button>
      </div>
    </div>
  );
};

export default GeneratedImage;