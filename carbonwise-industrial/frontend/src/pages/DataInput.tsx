import React from 'react';
import DataUpload from '../components/DataUpload';
import { Upload } from 'lucide-react';

const DataInput: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Upload size={16} className="text-cyan-400" />
          <p className="metric-label">Data Management</p>
        </div>
        <h1 className="text-2xl font-bold text-slate-50 tracking-tight">Data Input</h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Import CSV files or manually enter operational data for emission calculation
        </p>
      </div>

      <DataUpload />
    </div>
  );
};

export default DataInput;
