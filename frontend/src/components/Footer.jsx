import React from 'react';
import { Share2, Heart, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950/80 py-6 mt-12 text-stone-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Share2 size={16} className="text-amber-500" />
          <span className="font-bold text-stone-300">CareerGraph</span>
          <span>— Graph-based Candidate & Job Matching Platform</span>
        </div>

        <div className="flex items-center gap-1 text-stone-400">
          <span>Built with</span>
          <Heart size={12} className="text-amber-500 fill-amber-500" />
          <span>by <strong className="text-stone-200">Mona Badr</strong></span>
        </div>
      </div>
    </footer>
  );
}