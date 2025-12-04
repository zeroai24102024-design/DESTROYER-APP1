import React from 'react';
import { LockClosedIcon, ArrowLeftIcon } from '@heroicons/react/24/solid';

interface PremiumPageProps {
  onBack: () => void;
}

const PremiumPage: React.FC<PremiumPageProps> = ({ onBack }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative">
      
      <button 
        onClick={onBack}
        className="absolute top-4 left-4 flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        <span>RETURN TO TERMINAL</span>
      </button>

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-neutral-900/50 border border-neutral-800 p-8 rounded-xl flex flex-col items-center opacity-50 grayscale">
             <h3 className="text-xl font-bold mb-4">BASIC</h3>
             <div className="text-4xl font-black mb-8">$0</div>
             <ul className="text-sm space-y-2 mb-8 text-neutral-400">
                <li>Standard Generation</li>
                <li>Watermarked Output</li>
                <li>Slow Processing</li>
             </ul>
             <button disabled className="w-full py-2 bg-neutral-800 text-neutral-500 cursor-not-allowed">ACTIVE</button>
          </div>

          {/* Card 2 - TARGET */}
          <div className="bg-black border-2 border-red-600 p-8 rounded-xl flex flex-col items-center relative transform scale-105 shadow-[0_0_50px_rgba(220,38,38,0.2)]">
             <div className="absolute -top-3 bg-red-600 text-black font-bold px-4 py-1 text-xs">LOCKED</div>
             <LockClosedIcon className="w-12 h-12 text-red-600 mb-4" />
             <h3 className="text-xl font-bold mb-4 text-red-500">DESTROYER ELITE</h3>
             <div className="text-5xl font-black mb-8 text-white">$99<span className="text-sm align-top text-neutral-500">/MO</span></div>
             <ul className="text-sm space-y-3 mb-8 text-left w-full text-neutral-300">
                <li className="flex items-center gap-2"><span className="text-red-500">✓</span> NO WATERMARK</li>
                <li className="flex items-center gap-2"><span className="text-red-500">✓</span> 4K RESOLUTION</li>
                <li className="flex items-center gap-2"><span className="text-red-500">✓</span> PRIORITY GPU</li>
                <li className="flex items-center gap-2"><span className="text-red-500">✓</span> REMOVE LIMITS</li>
             </ul>
             
             <div className="w-full py-3 bg-red-600 text-black font-black cursor-not-allowed opacity-80 flex items-center justify-center gap-2">
                PAYMENT GATEWAY OFFLINE
             </div>
             <p className="text-[10px] text-red-400 mt-2">CONTACT ADMINISTRATOR [ARIF VAI]</p>
          </div>

          {/* Card 3 */}
          <div className="bg-neutral-900/50 border border-neutral-800 p-8 rounded-xl flex flex-col items-center opacity-50 grayscale">
             <h3 className="text-xl font-bold mb-4">ENTERPRISE</h3>
             <div className="text-4xl font-black mb-8">$???</div>
             <ul className="text-sm space-y-2 mb-8 text-neutral-400">
                <li>Dedicated Server</li>
                <li>API Access</li>
                <li>Custom Models</li>
             </ul>
             <button disabled className="w-full py-2 bg-neutral-800 text-neutral-500 cursor-not-allowed">CONTACT SALES</button>
          </div>
      </div>
    </div>
  );
};

export default PremiumPage;