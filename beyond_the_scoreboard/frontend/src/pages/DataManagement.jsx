import React, { useState } from 'react';
import { 
  Database, 
  UploadCloud, 
  Download, 
  RefreshCw, 
  PlusCircle, 
  CheckCircle2, 
  AlertCircle, 
  FileText,
  Sparkles,
  Table
} from 'lucide-react';
import { generateSampleData, resetDatabase, uploadDataset } from '../services/api';

export default function DataManagement({ onDataMutated }) {
  const [generating, setGenerating] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);
  const [uploadPreview, setUploadPreview] = useState(null);
  const [sampleCount, setSampleCount] = useState(5);

  async function handleGenerate() {
    try {
      setGenerating(true);
      setMessage(null);
      const res = await generateSampleData(sampleCount);
      setMessage({ type: 'success', text: res.message });
      if (onDataMutated) onDataMutated();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to generate synthetic matches.' });
    } finally {
      setGenerating(false);
    }
  }

  async function handleReset() {
    if (window.confirm('Reset database back to the pristine 18-player demonstration state? All newly created records will be refreshed.')) {
      try {
        setResetting(true);
        setMessage(null);
        const res = await resetDatabase();
        setMessage({ type: 'success', text: res.message });
        if (onDataMutated) onDataMutated();
      } catch (err) {
        setMessage({ type: 'error', text: 'Failed to reset database.' });
      } finally {
        setResetting(false);
      }
    }
  }

  async function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploading(true);
      setMessage(null);
      setUploadPreview(null);
      const res = await uploadDataset(file);
      if (res.status === 'success') {
        setMessage({ type: 'success', text: res.message });
        setUploadPreview(res);
      } else {
        setMessage({ type: 'error', text: res.message });
        setUploadPreview(res);
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Error uploading or validating CSV file.' });
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400">
              <Database className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Data Pipeline & Simulation Management
            </h2>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Maintain dataset integrity, export player analytics, simulate tournament fixtures, and validate external CSV imports.
          </p>
        </div>

        {/* Global Reset Button */}
        <button
          onClick={handleReset}
          disabled={resetting}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 rounded-xl text-xs font-semibold transition cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${resetting ? 'animate-spin' : ''}`} />
          <span>Reset Demonstration State</span>
        </button>
      </div>

      {/* Status Notice */}
      {message && (
        <div className={`p-4 rounded-xl border flex items-center space-x-3 text-xs ${
          message.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
            : 'bg-red-500/10 border-red-500/30 text-red-300'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* 2. ACTIONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Synthetic Data Generation */}
        <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Generate Synthetic Match Telemetry</h3>
              <p className="text-xs text-gray-400">Inject additional realistic match records into SQLite</p>
            </div>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            Generates simulated tournament matches complete with authentic Ball Badminton 29-point sets, unforced error distributions, and position-specific player stats.
          </p>

          <div className="flex items-center space-x-3 pt-2">
            <div className="flex items-center space-x-2">
              <label className="text-xs text-gray-400">Match Count:</label>
              <select
                value={sampleCount}
                onChange={(e) => setSampleCount(parseInt(e.target.value))}
                className="bg-[#17223B] border border-[#233150] rounded-lg px-2.5 py-1 text-xs text-white"
              >
                <option value={3}>3 Matches</option>
                <option value={5}>5 Matches</option>
                <option value={10}>10 Matches</option>
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="flex items-center space-x-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold shadow-md transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{generating ? 'Simulating Matches...' : 'Generate Matches'}</span>
            </button>
          </div>
        </div>

        {/* Export Data */}
        <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Export Player Analytics Dataset</h3>
                <p className="text-xs text-gray-400">Download formatted CSV reports</p>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              Exports the entire player roster including lifetime matches, calculated performance indices, error ratios, and tier classifications for viva documentation or spreadsheet reporting.
            </p>
          </div>

          <div className="pt-2">
            <a
              href="/api/data/export/players"
              download
              className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-md transition"
            >
              <FileText className="w-4 h-4" />
              <span>Download Players Report (.CSV)</span>
            </a>
          </div>
        </div>
      </div>

      {/* 3. CSV UPLOAD & VALIDATION DROPZONE */}
      <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-amber-400" />
            <span>Upload External Match CSV Dataset</span>
          </h3>
          <p className="text-xs text-gray-400">Validate schema conformity with required telemetry fields</p>
        </div>

        <div className="border-2 border-dashed border-[#233150] hover:border-sky-500/50 rounded-2xl p-8 text-center transition">
          <UploadCloud className="w-10 h-10 text-gray-500 mx-auto mb-3" />
          <p className="text-sm font-medium text-white mb-1">
            Drag and drop your Ball Badminton CSV file, or browse
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Expected columns: <code className="text-sky-400">name, position, team, matches_played, overall_score</code>
          </p>

          <label className="inline-block px-4 py-2 bg-[#17223B] hover:bg-[#1E2D4F] border border-[#27375B] text-sky-400 rounded-xl text-xs font-semibold cursor-pointer transition">
            <span>Browse CSV File</span>
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleFileUpload} 
              className="hidden" 
            />
          </label>
        </div>

        {/* Upload Preview Table */}
        {uploadPreview && uploadPreview.preview && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Table className="w-4 h-4 text-sky-400" />
                <span>Dataset Preview ({uploadPreview.total_rows} Records Validated)</span>
              </h4>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#233150] bg-[#0D1424]">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="bg-[#141E34] text-gray-400 text-[10px] uppercase">
                  <tr>
                    {uploadPreview.columns.map((col, idx) => (
                      <th key={idx} className="py-2 px-3 font-semibold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A2640]">
                  {uploadPreview.preview.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#162138]">
                      {uploadPreview.columns.map((col, cIdx) => (
                        <td key={cIdx} className="py-2 px-3 font-mono text-[11px]">{row[col]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
