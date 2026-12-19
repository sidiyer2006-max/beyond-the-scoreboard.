import React from 'react';
import { Menu, ShieldAlert, Cpu, Sparkles, RefreshCw } from 'lucide-react';

export default function Navbar({ activeTab, setIsMobileOpen, onRefresh, isRefreshing }) {
  const titles = {
    dashboard: { title: 'Dashboard Overview', desc: 'Real-time simulated telemetry & performance distribution across clubs' },
    players: { title: 'Player Management', desc: 'Comprehensive roster, positions, and lifetime match records' },
    matches: { title: 'Match Analytics', desc: 'In-depth breakdown of 10+ match telemetry metrics and head-to-head records' },
    evaluation: { title: 'Player Performance Evaluation', desc: 'Weighted transparent scoring breakdown and radar metrics' },
    prediction: { title: 'AI Performance Prediction (XGBoost)', desc: 'Pre-match and in-match predictive modeling with feature attribution' },
    comparison: { title: 'Head-to-Head Comparison', desc: 'Direct side-by-side metric comparison and automated tactical synthesis' },
    insights: { title: 'Intelligent Performance Insights', desc: 'Automated statistical observations & position-specific coaching drills' },
    data: { title: 'Data Management & Simulation', desc: 'Dataset generation, CSV import/export, and database reset' },
    about: { title: 'About Project & Methodology', desc: 'System architecture, mathematical formulations, and academic documentation' }
  };

  const current = titles[activeTab] || { title: 'Ball Badminton Intelligence', desc: 'Sports Analytics' };

  return (
    <header className="sticky top-0 z-30 bg-[#0B0F19]/90 backdrop-blur-md border-b border-[#1F293D] px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left: Mobile Toggle & Page Title */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-2 rounded-lg bg-[#151E33] border border-[#233150] text-gray-300 lg:hidden hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              {current.title}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {current.desc}
            </p>
          </div>
        </div>

        {/* Right: Simulated Academic Badge & Actions */}
        <div className="flex items-center space-x-3">
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#121B30] border border-[#1E2B47] text-xs text-gray-300">
            <span className="w-2 h-2 rounded-full bg-sky-400"></span>
            <span className="font-medium text-sky-300">Simulated Telemetry</span>
            <span className="text-gray-400 text-[11px]">(Academic Prototype)</span>
          </div>

          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#17223B] hover:bg-[#1E2D4F] border border-[#27375B] text-xs text-gray-200 transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-sky-400 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          )}

          <div className="flex items-center space-x-2 pl-2 border-l border-gray-800">
            <div className="w-8 h-8 rounded-full bg-linear-to-r from-amber-500 to-orange-600 flex items-center justify-center text-xs font-bold text-white shadow-md">
              BB
            </div>
            <div className="hidden xl:block text-left">
              <div className="text-xs font-semibold text-white leading-tight">Coach / Analyst</div>
              <div className="text-[10px] text-gray-400">Evaluation Portal</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
