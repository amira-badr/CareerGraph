import React, { useState } from 'react';
import { User, Mail, MapPin, Briefcase, Award, CheckCircle2, Save } from 'lucide-react';

export default function Profile() {
  const [profileData, setProfileData] = useState({
    name: 'Mona Badr',
    title: 'Junior Full Stack Web Developer',
    email: 'mona@example.com',
    location: 'Egypt',
    experienceYears: '27+ Years',
    bio: 'Passionate MERN Stack Developer focusing on building scalable web applications and graph-based recommendation interfaces.',
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 relative z-10">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-stone-950 font-bold text-3xl shadow-lg shadow-amber-900/20">
            {profileData.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-100">{profileData.name}</h1>
            <p className="text-amber-400 font-medium text-sm flex items-center gap-1.5 mt-0.5">
              <Briefcase size={15} />
              {profileData.title}
            </p>
            <div className="flex items-center gap-4 text-xs text-stone-400 mt-2">
              <span className="flex items-center gap-1">
                <MapPin size={13} className="text-amber-500" />
                {profileData.location}
              </span>
              <span className="flex items-center gap-1">
                <Award size={13} className="text-amber-500" />
                {profileData.experienceYears}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-stone-100 mb-4 flex items-center gap-2">
          <User size={18} className="text-amber-500" />
          Edit Profile Information
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-400 mb-1">Full Name</label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 text-sm focus:outline-none focus:border-amber-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-400 mb-1">Target Title</label>
              <input
                type="text"
                value={profileData.title}
                onChange={(e) => setProfileData({ ...profileData, title: e.target.value })}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 text-sm focus:outline-none focus:border-amber-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-400 mb-1">Professional Bio</label>
            <textarea
              rows={3}
              value={profileData.bio}
              onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-200 text-sm focus:outline-none focus:border-amber-500/50 resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-sm rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-amber-900/20"
            >
              <Save size={16} />
              Save Profile
            </button>

            {isSaved && (
              <span className="text-emerald-400 text-xs font-medium flex items-center gap-1">
                <CheckCircle2 size={14} />
                Profile updated successfully!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}