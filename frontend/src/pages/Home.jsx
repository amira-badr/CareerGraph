import React from 'react';
import { mockData } from '../mockData';
import GraphVisualizer from '../components/GraphVisualizer';
import { Sparkles, Share2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950/30 p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-stone-800 shadow-xl">
        <div className="max-w-2xl space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] sm:text-xs font-medium">
            <Sparkles size={13} />
            <span>Graph Database Powered Recommendation</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-stone-100 tracking-tight leading-tight">
            Discover Career Connections Through <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent">Graph Data</span>
          </h1>

          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            SkillGraph maps relationships between candidates, skills, job positions, and companies using graph traversal algorithms.
          </p>
        </div>
      </div>

      {/* Graph Visualizer Section */}
      <div className="space-y-3 sm:space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-stone-100 flex items-center gap-2">
            <Share2 size={18} className="text-amber-500" />
            Live Knowledge Graph
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm">Interactive visualization of candidate skills and job requirements.</p>
        </div>

        <GraphVisualizer data={mockData.graphData} />
      </div>
    </div>
  );
}