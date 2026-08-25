import React from 'react';
import { LayoutDashboard, TrendingUp, Network, Briefcase, Award } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { title: 'Graph Nodes', value: '7', change: '+2 this week', icon: Network, color: 'text-amber-500' },
    { title: 'Job Matches', value: '4 Positions', change: '85% avg match', icon: Briefcase, color: 'text-emerald-400' },
    { title: 'Active Skills', value: '5 Skills', change: 'Top: React.js', icon: Award, color: 'text-blue-400' },
    { title: 'Profile Views', value: '128', change: '+18% growth', icon: TrendingUp, color: 'text-purple-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-stone-900 p-6 rounded-2xl border border-stone-800">
        <h1 className="text-2xl font-bold text-stone-100 flex items-center gap-2">
          <LayoutDashboard className="text-amber-500" size={24} />
          Graph Analytics & Match Insights
        </h1>
        <p className="text-stone-400 text-sm mt-1">
          Real-time metrics on your skill nodes, candidate matching performance, and connections.
        </p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-stone-900 border border-stone-800 p-5 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-400 font-medium">{stat.title}</span>
                <Icon size={20} className={stat.color} />
              </div>
              <div className="text-2xl font-extrabold text-stone-100">{stat.value}</div>
              <div className="text-xs text-stone-500">{stat.change}</div>
            </div>
          );
        })}
      </div>

      {/* Match Breakdown Section */}
      <div className="bg-stone-900 border border-stone-800 p-6 rounded-2xl space-y-4">
        <h2 className="text-lg font-bold text-stone-100">Top Position Match Analysis</h2>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs text-stone-300 mb-1">
              <span>Full Stack Developer (Wexa)</span>
              <span className="text-amber-400 font-bold">95%</span>
            </div>
            <div className="w-full bg-stone-950 h-2.5 rounded-full overflow-hidden border border-stone-800">
              <div className="bg-amber-500 h-full rounded-full w-[95%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-stone-300 mb-1">
              <span>Frontend Developer (TechCorp)</span>
              <span className="text-amber-400 font-bold">88%</span>
            </div>
            <div className="w-full bg-stone-950 h-2.5 rounded-full overflow-hidden border border-stone-800">
              <div className="bg-amber-500 h-full rounded-full w-[88%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-stone-300 mb-1">
              <span>React Engineer (SoftDev)</span>
              <span className="text-amber-400 font-bold">72%</span>
            </div>
            <div className="w-full bg-stone-950 h-2.5 rounded-full overflow-hidden border border-stone-800">
              <div className="bg-amber-500 h-full rounded-full w-[72%]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}