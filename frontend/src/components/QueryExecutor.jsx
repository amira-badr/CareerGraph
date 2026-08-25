import React, { useState } from 'react';
import { executeCypherQuery } from '../api';

export const QueryExecutor = () => {
  const [query, setQuery] = useState(
    'MATCH (p:Person {name: "Amira Badr"})-[:HAS_SKILL]->(s:Skill)-[:REQUIRED_FOR]->(j:Job)-[:OFFERED_BY]->(c:Company) RETURN j.title AS Job, c.name AS Company, collect(s.name) AS MatchedSkills'
  );
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRunQuery = async () => {
    setLoading(true);
    setError(null);
    const response = await executeCypherQuery(query);
    if (response.success) {
      setResults(response.data);
    } else {
      setError(response.error);
    }
    setLoading(false);
  };

  return (
    <div className="bg-slate-800 text-white p-6 rounded-lg shadow-md my-4">
      <h3 className="text-xl font-bold mb-3 text-amber-400">⚡ Cypher Query Executor</h3>
      <textarea
        className="w-full bg-slate-900 text-green-400 p-3 rounded font-mono text-sm border border-slate-700 focus:outline-none focus:border-amber-400"
        rows="4"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        onClick={handleRunQuery}
        disabled={loading}
        className="mt-3 px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded transition-colors"
      >
        {loading ? 'Executing...' : 'Run Cypher Query'}
      </button>

      {error && (
        <div className="mt-4 p-3 bg-red-900/50 border border-red-500 text-red-200 rounded">
          ❌ {error}
        </div>
      )}

      {results && (
        <div className="mt-4 bg-slate-900 p-4 rounded border border-slate-700 overflow-x-auto">
          <h4 className="text-sm font-semibold text-slate-400 mb-2">Query Results ({results.length}):</h4>
          <pre className="text-xs text-amber-300 font-mono">
            {JSON.stringify(results, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};