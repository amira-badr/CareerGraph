import React from 'react';
import { Building2, MapPin, CheckCircle2, Code2 } from 'lucide-react';

export default function JobCard({ job }) {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 hover:border-amber-500/40 transition-all duration-300 shadow-lg hover:shadow-amber-900/10 flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        {/* رأس الكارت: اسم الوظيفة ونسبة التطابق */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
              {job.title}
            </h3>
            <div className="flex items-center gap-3 text-stone-400 text-sm mt-1">
              <span className="flex items-center gap-1">
                <Building2 size={14} className="text-amber-500" />
                {job.company}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin size={14} className="text-stone-500" />
                {job.location}
              </span>
            </div>
          </div>

          {/* شارة نسبة التطابق (Match Rate) */}
          <div className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold flex items-center gap-1">
            <CheckCircle2 size={13} />
            <span>{job.matchRate} Match</span>
          </div>
        </div>

        {/* المهارات المطلوبة للوظيفة */}
        <div className="space-y-2 pt-2">
          <span className="text-xs font-medium text-stone-500 flex items-center gap-1">
            <Code2 size={12} />
            Required Skills:
          </span>
          <div className="flex flex-wrap gap-2">
            {job.skillsRequired.map((skill, index) => (
              <span
                key={index}
                className="px-2.5 py-1 rounded-md bg-stone-950 border border-stone-800 text-stone-300 text-xs font-mono"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* زر التقديم والتفاصيل */}
      <button className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-amber-600 hover:text-stone-950 text-stone-200 text-sm font-semibold transition-all duration-200 border border-stone-700/50">
        Apply Position
      </button>
    </div>
  );
}