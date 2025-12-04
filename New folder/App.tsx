import React, { useState } from 'react';
import RGBBorderLayout from './components/RGBBorderLayout';
import InputControls from './components/InputControls';
import GeneratedImage from './components/GeneratedImage';
import Auth from './components/Auth';
import PremiumPage from './components/PremiumPage';
import ExternalTools from './components/ExternalTools';
import YouTubePanel from './components/YouTubePanel';
import { GeneratedImage as GeneratedImageType, GenerationConfig, LoadingState, ViewMode } from './types';
import { generateImageWithGemini } from './services/geminiService';
import { PhotoIcon, ClockIcon, KeyIcon } from '@heroicons/react/24/outline';

const YOUTUBE_API_KEY = 'AIzaSyA_XzB56b05XTvVNmRBq84g_FW1AOgStys';

const App: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<GeneratedImageType | null>(null);
  const [history, setHistory] = useState<GeneratedImageType[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>({ status: 'idle' });
  const [viewMode, setViewMode] = useState<ViewMode>('login');
  const [showYoutube, setShowYoutube] = useState(false);

  const handleGenerate = async (config: GenerationConfig) => {
    setLoadingState({ status: 'generating' });
    setCurrentImage(null);

    try {
      const base64Url = await generateImageWithGemini(config.prompt, config.aspectRatio, config.referenceImage);
      
      const newImage: GeneratedImageType = {
        id: Date.now().toString(),
        url: base64Url,
        prompt: config.prompt,
        aspectRatio: config.aspectRatio,
        createdAt: Date.now(),
      };

      setCurrentImage(newImage);
      setHistory((prev) => [newImage, ...prev]);
      setLoadingState({ status: 'success' });
    } catch (error) {
      console.error(error);
      setLoadingState({ 
        status: 'error', 
        message: 'FAILED TO GENERATE. VERIFY SYSTEM PARAMETERS.' 
      });
    }
  };

  const handleSelectHistory = (img: GeneratedImageType) => {
      setCurrentImage(img);
  };

  const handleAuthSuccess = () => {
    setViewMode('app');
  };

  // Render Logic
  const renderContent = () => {
    if (viewMode === 'premium') {
      return <PremiumPage onBack={() => setViewMode('app')} />;
    }

    if (viewMode === 'login' || viewMode === 'register') {
      return (
        <Auth 
          view={viewMode} 
          onChangeView={(v) => setViewMode(v)} 
          onSuccess={handleAuthSuccess} 
        />
      );
    }

    // Main App View
    return (
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden h-full">
        
        {/* Left Panel: Controls & History */}
        <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-neutral-800 p-6 md:p-8 flex flex-col gap-8 overflow-y-auto">
          
          <div className="mb-4 space-y-2">
             <div className="flex items-center justify-between">
                <div className="inline-block px-3 py-1 bg-red-900/30 border border-red-800 rounded-none text-[10px] font-mono tracking-widest uppercase text-red-500">
                   SYSTEM V3.0
                </div>
                <button 
                  onClick={() => setViewMode('premium')}
                  className="flex items-center gap-1 text-[10px] bg-amber-500/10 border border-amber-500/50 text-amber-500 px-2 py-1 hover:bg-amber-500/20 transition-colors uppercase font-bold tracking-wider"
                >
                   <KeyIcon className="w-3 h-3" />
                   PREMIUM UNLOCK
                </button>
             </div>
             <h1 className="text-4xl font-black text-white tracking-tighter uppercase">
               DESTROYER <span className="text-red-600">AI</span>
             </h1>
             <p className="text-neutral-500 text-xs font-mono leading-relaxed uppercase tracking-wide">
               DEPLOYING ADVANCED GENERATIVE PROTOCOLS FOR VISUAL SYNTHESIS.
             </p>
          </div>

          <InputControls onGenerate={handleGenerate} isGenerating={loadingState.status === 'generating'} />
          
          {loadingState.status === 'error' && (
             <div className="p-4 bg-red-900/20 border border-red-800/50 rounded-none text-red-500 text-xs font-mono">
                [ERROR] {loadingState.message}
             </div>
          )}

          {/* History List */}
          <div className="flex-1 flex flex-col min-h-0">
             <div className="flex items-center gap-2 mb-4 text-neutral-500 border-b border-neutral-800 pb-2">
                <ClockIcon className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-widest">MISSION LOG</span>
             </div>
             
             <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {history.length === 0 ? (
                    <div className="text-center py-10 opacity-30">
                        <PhotoIcon className="w-12 h-12 mx-auto mb-2" />
                        <p className="text-xs font-mono">NO DATA FOUND</p>
                    </div>
                ) : (
                    history.map((item) => (
                        <div 
                            key={item.id} 
                            onClick={() => handleSelectHistory(item)}
                            className={`p-3 rounded-none flex items-center gap-3 cursor-pointer transition-colors group ${currentImage?.id === item.id ? 'bg-neutral-800 border-l-2 border-l-red-600' : 'hover:bg-neutral-800/50 border-l-2 border-l-transparent'}`}
                        >
                            <img src={item.url} alt="thumbnail" className="w-12 h-12 object-cover bg-neutral-900" />
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-neutral-300 truncate font-bold group-hover:text-white transition-colors uppercase">{item.prompt}</p>
                                <p className="text-[10px] text-neutral-600">{item.aspectRatio}</p>
                            </div>
                        </div>
                    ))
                )}
             </div>
          </div>
        </div>

        {/* Right Panel: Display */}
        <div className="w-full md:w-2/3 p-6 md:p-8 bg-black/50 flex flex-col justify-center items-center overflow-y-auto relative">
           <GeneratedImage image={currentImage} loading={loadingState.status === 'generating'} />
           
           <div className="mt-8 flex items-center gap-2 text-neutral-700 text-[10px] font-mono uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              <span>DESTROYER ENGINE: ONLINE</span>
           </div>

           <ExternalTools onOpenYoutube={() => setShowYoutube(true)} />
        </div>

      </div>
    );
  };

  return (
    <RGBBorderLayout>
      {renderContent()}

      {/* YouTube Side Panel Overlay */}
      {showYoutube && (
        <YouTubePanel 
          apiKey={YOUTUBE_API_KEY} 
          onClose={() => setShowYoutube(false)} 
        />
      )}
    </RGBBorderLayout>
  );
};

export default App;