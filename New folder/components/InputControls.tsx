import React, { useState, useRef } from 'react';
import { AspectRatio, GenerationConfig } from '../types';
import { SparklesIcon, PhotoIcon, XMarkIcon } from '@heroicons/react/24/solid';

interface InputControlsProps {
  onGenerate: (config: GenerationConfig) => void;
  isGenerating: boolean;
}

const InputControls: React.FC<InputControlsProps> = ({ onGenerate, isGenerating }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate({ prompt, aspectRatio, referenceImage });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setReferenceImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const ratios: AspectRatio[] = ['1:1', '16:9', '9:16', '3:4', '4:3'];

  return (
    <div className="w-full max-w-lg mx-auto md:max-w-none">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {/* Prompt Input */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to create..."
              className="w-full h-32 bg-neutral-900 text-white placeholder-neutral-500 rounded-lg p-4 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-white/20 resize-none text-lg font-light"
              disabled={isGenerating}
            />
          </div>
        </div>

        {/* Upload Reference Image Section */}
        <div>
          <label className="block text-neutral-400 text-xs font-mono uppercase tracking-wider mb-2">
            Reference Image (Optional)
          </label>
          
          {!referenceImage ? (
             <div 
               onClick={() => fileInputRef.current?.click()}
               className="border-2 border-dashed border-neutral-700 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:border-neutral-500 hover:bg-neutral-800/50 transition-all group"
             >
                <PhotoIcon className="w-8 h-8 text-neutral-600 group-hover:text-neutral-300 transition-colors" />
                <span className="text-neutral-500 text-sm mt-2">Upload photo</span>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                  disabled={isGenerating}
                />
             </div>
          ) : (
            <div className="relative inline-block mt-2">
               <div className="relative rounded-lg overflow-hidden border border-neutral-600 group">
                  <img src={referenceImage} alt="Reference" className="h-20 w-20 object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <button 
                       type="button" 
                       onClick={clearImage}
                       className="text-white hover:text-red-400 p-1"
                     >
                        <XMarkIcon className="w-5 h-5" />
                     </button>
                  </div>
               </div>
               <span className="text-xs text-neutral-500 block mt-1">Image uploaded</span>
            </div>
          )}
        </div>

        {/* Settings Row */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                <span className="text-neutral-400 text-sm font-mono mr-2 uppercase tracking-wider">Ratio:</span>
                {ratios.map((r) => (
                    <button
                        key={r}
                        type="button"
                        onClick={() => setAspectRatio(r)}
                        className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                            aspectRatio === r 
                            ? 'bg-white text-black font-bold' 
                            : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                        }`}
                        disabled={isGenerating}
                    >
                        {r}
                    </button>
                ))}
            </div>

            <button
                type="submit"
                disabled={!prompt.trim() || isGenerating}
                className={`w-full md:w-auto px-8 py-3 rounded-lg font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
                    !prompt.trim() || isGenerating
                    ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-white text-black hover:bg-neutral-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                }`}
            >
                {isGenerating ? (
                   <>Processing...</> 
                ) : (
                   <><SparklesIcon className="w-5 h-5" /> Generate</>
                )}
            </button>
        </div>

      </form>
    </div>
  );
};

export default InputControls;