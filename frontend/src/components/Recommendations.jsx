import React, { useEffect, useState } from 'react';
import { fetchRecommendations } from '../api';

export const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getRecs = async () => {
      const data = await fetchRecommendations('Amira Badr');
      setRecommendations(data);
      setLoading(false);
    };
    getRecs();
  }, []);

  if (loading) {
    return <div className="text-center py-6 text-amber-400 font-medium">جاري تحميل التوصيات من Neo4j...</div>;
  }

  return (
    <div className="bg-slate-900 text-white p-6 rounded-xl border border-slate-800 shadow-xl my-6">
      <h2 className="text-2xl font-bold mb-4 text-amber-400 flex items-center gap-2">
        🎯 Smart Job Recommendations
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec, index) => (
          <div key={index} className="bg-slate-800 p-5 rounded-lg border border-slate-700 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white">{rec.title}</h3>
                <span className="bg-amber-500/20 text-amber-300 font-bold px-3 py-1 rounded-full text-sm border border-amber-500/30">
                  {rec.matchPercentage}% Match
                </span>
              </div>
              <p className="text-slate-400 text-sm mb-4">🏢 Company: <span className="text-slate-200">{rec.company}</span></p>
              
              <div className="mb-2">
                <p className="text-xs text-slate-400 mb-1">Matched Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {rec.matchedSkills && rec.matchedSkills.map((skill, sIdx) => (
                    <span key={sIdx} className="bg-emerald-950 text-emerald-400 text-xs px-2.5 py-1 rounded border border-emerald-800 font-mono">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};