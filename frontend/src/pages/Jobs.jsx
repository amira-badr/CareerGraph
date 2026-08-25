import React, { useState } from 'react';
import { mockData } from '../mockData';
import JobCard from '../components/JobCard';
import { Search, Briefcase, Filter } from 'lucide-react';

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');

  // تصفية الوظائف بناءً على البحث في العنوان أو اسم الشركة أو المهارات
  const filteredJobs = mockData.jobs.filter((job) => {
    const term = searchTerm.toLowerCase();
    const matchesTitle = job.title.toLowerCase().includes(term);
    const matchesCompany = job.company.toLowerCase().includes(term);
    const matchesSkill = job.skillsRequired.some((skill) =>
      skill.toLowerCase().includes(term)
    );
    return matchesTitle || matchesCompany || matchesSkill;
  });

  return (
    <div className="space-y-6">
      {/* رأس الصفحة مع شريط البحث */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-stone-900 p-6 rounded-2xl border border-stone-800">
        <div>
          <h1 className="text-2xl font-bold text-stone-100 flex items-center gap-2">
            <Briefcase className="text-amber-500" size={24} />
            Available Positions
          </h1>
          <p className="text-stone-400 text-sm">
            Explore jobs and matching skill sets linked in our Knowledge Graph.
          </p>
        </div>

        {/* مربع البحث */}
        <div className="relative min-w-[280px] sm:min-w-[340px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
          <input
            type="text"
            placeholder="Search by job title, company, or skill..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-4 py-2.5 text-stone-200 text-sm focus:outline-none focus:border-amber-500/50 transition-colors placeholder:text-stone-600"
          />
        </div>
      </div>

      {/* شبكة عرض كروت الوظائف */}
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-stone-900/50 rounded-2xl border border-stone-800 text-stone-500">
          No jobs found matching your search term.
        </div>
      )}
    </div>
  );
}