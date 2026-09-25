import React from 'react';
import { FileText } from 'lucide-react';
import { ReportDownload } from '../components/ReportDownload';

export const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Corporate Sustainability Reports</h1>
        <p className="text-xs text-slate-400 mt-1">Download official PDF decarbonization executive report & compliance documentation</p>
      </div>

      <div className="py-8">
        <ReportDownload />
      </div>
    </div>
  );
};
