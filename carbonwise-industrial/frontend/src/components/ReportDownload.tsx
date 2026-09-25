import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, ShieldAlert } from 'lucide-react';
import { downloadPDFReport } from '../api/reportsApi';

export const ReportDownload: React.FC = () => {
  const [downloading, setDownloading] = useState<boolean>(false);
  const [downloadDone, setDownloadDone] = useState<boolean>(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadPDFReport();
      setDownloadDone(true);
      setTimeout(() => setDownloadDone(false), 4000);
    } catch (err) {
      console.error('PDF download error:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="p-8 rounded-2xl glass-card border border-white/10 text-center space-y-6 max-w-xl mx-auto">
      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
        <FileText className="w-8 h-8" />
      </div>

      <div>
        <h3 className="text-xl font-extrabold text-slate-100">Executive PDF Sustainability Report</h3>
        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
          Generate an official, audit-ready corporate sustainability report formatted with GHG Protocol Scope 1/2/3 breakdown tables, Pareto hotspot analysis, and optimal action roadmap.
        </p>
      </div>

      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 text-left text-xs space-y-2">
        <div className="flex items-center space-x-2 text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Includes Scope 1, 2, and 3 emission inventories</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Pareto 80/20 hotspot ranking table</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Knapsack optimized decarbonization action plan</span>
        </div>
      </div>

      <button
        onClick={handleDownload}
        disabled={downloading}
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20"
      >
        <Download className="w-4 h-4" />
        <span>{downloading ? 'Generating PDF Document...' : 'Download Executive PDF Report'}</span>
      </button>

      {downloadDone && (
        <p className="text-xs font-semibold text-emerald-400 animate-fade-in">
          ✓ PDF Report downloaded successfully to your computer!
        </p>
      )}
    </div>
  );
};
