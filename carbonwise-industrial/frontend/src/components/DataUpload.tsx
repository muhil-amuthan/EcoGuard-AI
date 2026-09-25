import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { uploadCSV, addManualData } from '../api/emissionsApi';

const DataUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const [manualData, setManualData] = useState({
    date: new Date().toISOString().split('T')[0],
    electricity_kwh: 0,
    natural_gas_m3: 0,
    diesel_liters: 0,
    water_kl: 0,
    waste_tons: 0,
    transport_km: 0,
    steam_tons: 0,
    refrigerant_kg: 0,
  });

  const handleFileUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError(null);
    setResult(null);
    try {
      const res = await uploadCSV(file);
      setResult(res);
      setFile(null);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    setError(null);
    setResult(null);
    try {
      const res = await addManualData(manualData);
      setResult(res);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to add data');
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setManualData((prev) => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.name.endsWith('.csv')) setFile(dropped);
  };

  const fields = [
    { key: 'electricity_kwh', label: 'Electricity', unit: 'kWh' },
    { key: 'natural_gas_m3', label: 'Natural Gas', unit: 'm³' },
    { key: 'diesel_liters', label: 'Diesel', unit: 'L' },
    { key: 'water_kl', label: 'Water', unit: 'kL' },
    { key: 'waste_tons', label: 'Waste', unit: 't' },
    { key: 'transport_km', label: 'Transport', unit: 'km' },
    { key: 'steam_tons', label: 'Steam', unit: 't' },
    { key: 'refrigerant_kg', label: 'Refrigerant', unit: 'kg' },
  ];

  return (
    <div className="space-y-6">
      {/* CSV Upload */}
      <div className="glass-card-hover p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="p-2 rounded-xl bg-cyan-500/20">
            <Upload size={18} className="text-cyan-400" />
          </div>
          <div>
            <p className="metric-label">Bulk Import</p>
            <h3 className="text-base font-semibold text-slate-100">CSV Upload</h3>
          </div>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-10 text-center transition-all duration-300 cursor-pointer ${
            dragOver
              ? 'border-emerald-500/60 bg-emerald-500/8'
              : file
              ? 'border-emerald-500/40 bg-emerald-500/5'
              : 'border-slate-700 hover:border-slate-600 bg-slate-800/20'
          }`}
        >
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="hidden"
            id="csv-upload"
          />
          <label htmlFor="csv-upload" className="cursor-pointer block">
            {file ? (
              <>
                <FileText className="mx-auto mb-3 text-emerald-400" size={40} />
                <p className="text-emerald-400 font-semibold">{file.name}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {(file.size / 1024).toFixed(1)} KB — Ready to upload
                </p>
              </>
            ) : (
              <>
                <Upload className="mx-auto mb-3 text-slate-500" size={40} />
                <p className="text-slate-300 font-medium">Drop CSV here or click to browse</p>
                <p className="text-xs text-slate-600 mt-2">
                  Required: date, electricity_kwh, natural_gas_m3, diesel_liters, etc.
                </p>
              </>
            )}
          </label>
        </div>

        {file && (
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleFileUpload}
              disabled={uploading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Processing...
                </span>
              ) : (
                'Upload & Process'
              )}
            </button>
            <button
              onClick={() => setFile(null)}
              className="px-3 py-2 rounded-xl border border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Manual Input */}
      <div className="glass-card-hover p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="p-2 rounded-xl bg-emerald-500/20">
            <FileText size={18} className="text-emerald-400" />
          </div>
          <div>
            <p className="metric-label">Manual Entry</p>
            <h3 className="text-base font-semibold text-slate-100">Add Daily Record</h3>
          </div>
        </div>

        <form onSubmit={handleManualSubmit}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Date
              </label>
              <input
                type="date"
                value={manualData.date}
                onChange={(e) => setManualData((prev) => ({ ...prev, date: e.target.value }))}
                className="dark-input"
              />
            </div>
            {fields.map(({ key, label, unit }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  {label}{' '}
                  <span className="normal-case font-normal text-slate-600">({unit})</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={(manualData as any)[key]}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                  className="dark-input"
                  placeholder="0.00"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="mt-5 btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Saving...
              </span>
            ) : (
              'Add Record & Calculate Emissions'
            )}
          </button>
        </form>
      </div>

      {/* Feedback */}
      {result && (
        <div className="flex items-start gap-3 px-4 py-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 animate-slide-in">
          <CheckCircle2 className="text-emerald-400 flex-shrink-0 mt-0.5" size={18} />
          <div>
            <p className="text-sm font-semibold text-emerald-300">{result.message}</p>
            {result.records_created !== undefined && (
              <p className="text-xs text-emerald-500 mt-0.5">
                {result.records_created} records · {result.emissions_calculated} emissions calculated
              </p>
            )}
          </div>
        </div>
      )}
      {error && (
        <div className="flex items-start gap-3 px-4 py-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 animate-slide-in">
          <AlertCircle className="text-rose-400 flex-shrink-0 mt-0.5" size={18} />
          <p className="text-sm text-rose-300">{error}</p>
        </div>
      )}
    </div>
  );
};

export default DataUpload;
