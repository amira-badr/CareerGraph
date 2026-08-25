import React, { useState } from 'react';
import { mockData } from '../mockData';
import { Code2, Plus, Sparkles, Check, Trash2 } from 'lucide-react';

export default function Skills() {
  const [skills, setSkills] = useState([
    { id: 1, name: 'React.js', category: 'Frontend', level: 'Advanced', matchedJobs: 3 },
    { id: 2, name: 'JavaScript', category: 'Language', level: 'Advanced', matchedJobs: 4 },
    { id: 3, name: 'Node.js', category: 'Backend', level: 'Intermediate', matchedJobs: 2 },
    { id: 4, name: 'Tailwind CSS', category: 'Frontend', level: 'Advanced', matchedJobs: 3 },
  ]);

  const [newSkill, setNewSkill] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [level, setLevel] = useState('Intermediate');

  // إضافة مهارة جديدة
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;

    const skillObj = {
      id: Date.now(),
      name: newSkill.trim(),
      category,
      level,
      matchedJobs: Math.floor(Math.random() * 3) + 1,
    };

    setSkills([...skills, skillObj]);
    setNewSkill('');
  };

  // حذف مهارة
  const handleDelete = (id) => {
    setSkills(skills.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="bg-stone-900 p-6 rounded-2xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-100 flex items-center gap-2">
            <Code2 className="text-amber-500" size={24} />
            Skills Management & Graph Nodes
          </h1>
          <p className="text-stone-400 text-sm mt-1">
            Manage your personal skill graph nodes to improve job match accuracy.
          </p>
        </div>
        
        <div className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 text-xs font-semibold flex items-center gap-2">
          <Sparkles size={14} />
          <span>{skills.length} Connected Skills</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* نموذج إضافة مهارة جديدة */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 h-fit space-y-4">
          <h2 className="text-lg font-bold text-stone-100 flex items-center gap-2">
            <Plus size={18} className="text-amber-500" />
            Add New Skill Node
          </h2>

          <form onSubmit={handleAddSkill} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-stone-400 mb-1">Skill Name</label>
              <input
                type="text"
                placeholder="e.g., GraphQL, MongoDB, Python"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 text-sm focus:outline-none focus:border-amber-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-400 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 text-sm focus:outline-none focus:border-amber-500/50"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="Tools">Tools & DevOps</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-400 mb-1">Proficiency Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 text-sm focus:outline-none focus:border-amber-500/50"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-sm rounded-xl transition-all shadow-lg shadow-amber-900/20"
            >
              Add Node to Graph
            </button>
          </form>
        </div>

        {/* عرض شبكة المهارات المضافة */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="bg-stone-900 border border-stone-800 rounded-2xl p-5 flex flex-col justify-between space-y-3 hover:border-amber-500/30 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {skill.category}
                    </span>
                    <h3 className="text-lg font-bold text-stone-100 mt-1">{skill.name}</h3>
                  </div>

                  <button
                    onClick={() => handleDelete(skill.id)}
                    className="text-stone-600 hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-stone-400 pt-2 border-t border-stone-800/60">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check size={12} /> {skill.level}
                  </span>
                  <span className="text-stone-500">{skill.matchedJobs} Job Matches</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}