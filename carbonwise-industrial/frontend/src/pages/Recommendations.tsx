import React, { useState } from 'react';
import { Lightbulb, Filter } from 'lucide-react';
import { useRecommendations } from '../hooks/useRecommendations';
import { RecommendationCard } from '../components/RecommendationCard';

export const Recommendations: React.FC = () => {
  const [selectedScope, setSelectedScope] = useState<string>('all');
  const { actions, loading } = useRecommendations(selectedScope === 'all' ? undefined : selectedScope);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Decarbonization Recommendation Engine</h1>
          <p className="text-xs text-slate-400 mt-1">Curated catalog of industrial carbon reduction projects & payback metrics</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center space-x-2 bg-slate-900/60 p-1.5 rounded-xl border border-white/10 self-start">
          <Filter className="w-4 h-4 text-slate-400 ml-2" />
          {['all', 'Scope 1', 'Scope 2', 'Scope 3'].map((scope) => (
            <button
              key={scope}
              onClick={() => setSelectedScope(scope)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedScope === scope
                  ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {scope === 'all' ? 'All Scopes' : scope}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-8 text-center text-slate-400 animate-pulse">Loading Decarbonization Actions...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {actions.map((act) => (
            <RecommendationCard key={act.id} action={act} />
          ))}
        </div>
      )}
    </div>
  );
};
