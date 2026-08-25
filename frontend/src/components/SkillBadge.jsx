import React from 'react';
import { Award } from 'lucide-react';

export default function SkillBadge({ name, level = 'Intermediate' }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 border border-stone-800 rounded-xl text-xs text-stone-200">
      <Award size={13} className="text-amber-500" />
      <span className="font-medium">{name}</span>
      <span className="text-[10px] text-stone-500 bg-stone-950 px-1.5 py-0.5 rounded border border-stone-800">
        {level}
      </span>
    </div>
  );
}