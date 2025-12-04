import React, { useState } from 'react';
import { ViewMode } from '../types';

interface AuthProps {
  view: 'login' | 'register';
  onChangeView: (mode: ViewMode) => void;
  onSuccess: () => void;
}

const Auth: React.FC<AuthProps> = ({ view, onChangeView, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation of auth
    setTimeout(() => {
      onSuccess();
    }, 800);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-8 border border-neutral-800 bg-neutral-900/80 rounded-2xl backdrop-blur-sm relative overflow-hidden">
       {/* Decorative Elements */}
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-transparent"></div>
       <div className="absolute bottom-0 right-0 w-full h-1 bg-gradient-to-l from-red-600 to-transparent"></div>

       <h2 className="text-3xl font-black mb-8 tracking-tighter text-white">
         {view === 'login' ? 'SYSTEM LOGIN' : 'NEW OPERATOR'}
       </h2>

       <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="space-y-1">
             <label className="text-xs text-neutral-500 font-mono">IDENTIFIER</label>
             <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="USER@DESTROYER.AI"
                className="w-full bg-black border border-neutral-700 p-3 text-white focus:border-white focus:outline-none transition-colors"
                required
             />
          </div>

          <div className="space-y-1">
             <label className="text-xs text-neutral-500 font-mono">SECURITY KEY</label>
             <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black border border-neutral-700 p-3 text-white focus:border-white focus:outline-none transition-colors"
                required
             />
          </div>

          <button 
             type="submit"
             className="mt-4 w-full bg-white text-black font-black py-3 hover:bg-neutral-200 transition-colors tracking-widest"
          >
             {view === 'login' ? 'ACCESS TERMINAL' : 'INITIALIZE'}
          </button>
       </form>

       <div className="mt-6 flex gap-2 text-xs text-neutral-400">
         <span>{view === 'login' ? "NO CLEARANCE?" : "ALREADY REGISTERED?"}</span>
         <button 
           onClick={() => onChangeView(view === 'login' ? 'register' : 'login')}
           className="text-white hover:text-red-500 underline decoration-red-500 underline-offset-4"
         >
           {view === 'login' ? 'REGISTER NOW' : 'LOGIN HERE'}
         </button>
       </div>
    </div>
  );
};

export default Auth;