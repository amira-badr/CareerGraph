import React from 'react';
import { User, MapPin, Briefcase } from 'lucide-react';

export default function UserCard({ name = 'Amira Badr', role = 'Full Stack Developer', location = 'Egypt' }) {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold">
        <User size={20} />
      </div>
      <div>
        <h4 className="text-sm font-bold text-stone-100">{name}</h4>
        <p className="text-xs text-stone-400 flex items-center gap-1">
          <Briefcase size={12} className="text-amber-500" /> {role}
        </p>
      </div>
    </div>
  );
}