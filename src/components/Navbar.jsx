import React from 'react';
import { Star } from 'lucide-react';

export default function Navbar({ onNavigate }) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-md border-b border-white/5 px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
        <Star className="text-indigo-500" fill="currentColor" size={24} />
        <span className="font-black text-xl tracking-tighter text-white uppercase">Top Quize</span>
      </div>
      <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
        <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button>
        <button onClick={() => onNavigate('subjects')} className="hover:text-white transition-colors">Subjects</button>
        <span className="opacity-30 cursor-not-allowed">Support</span>
      </div>
    </nav>
  );
}