import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Swords, 
  Activity, 
  Cpu, 
  GitCompare, 
  Lightbulb, 
  Database, 
  Info,
  Flame,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'players', label: 'Player Management', icon: Users, badge: '18' },
  { id: 'matches', label: 'Match Analytics', icon: Swords },
  { id: 'evaluation', label: 'Performance Evaluation', icon: Activity },
  { id: 'prediction', label: 'AI Prediction (XGBoost)', icon: Cpu, isCore: true },
  { id: 'comparison', label: 'Player Comparison', icon: GitCompare },
  { id: 'insights', label: 'Performance Insights', icon: Lightbulb },
  { id: 'data', label: 'Data Management', icon: Database },
  { id: 'about', label: 'About Project', icon: Info },
];

export default function Sidebar({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#0E1526] border-r border-[#1F293D] flex flex-col
        transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="p-6 border-b border-[#1F293D] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-sky-500 to-amber-500 flex items-center justify-center shadow-lg shadow-sky-500/20">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-wide text-white font-['Rajdhani'] leading-none">
                BEYOND THE <span className="text-amber-400">SCOREBOARD</span>
              </h1>
              <p className="text-[10px] text-gray-400 tracking-wider uppercase mt-1 font-medium">
                Ball Badminton Intelligence
              </p>
            </div>
          </div>
        </div>

        {/* Project Tagline Pill */}
        <div className="px-5 py-3 bg-[#131B30] border-b border-[#1F293D]/60 flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-[11px] text-gray-300 italic truncate">
            "Transforming Match Data into Intelligence"
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase px-3 pb-2">
            Analytics & Models
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileOpen(false);
                }}
                className={`
                  w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all group
                  ${isActive 
                    ? 'bg-linear-to-r from-sky-600/30 to-sky-500/10 text-sky-400 border border-sky-500/30 shadow-md shadow-sky-500/5' 
                    : 'text-gray-300 hover:text-white hover:bg-[#151E33] border border-transparent'}
                `}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-sky-400' : 'text-gray-400 group-hover:text-gray-200'}`} />
                  <span className="tracking-wide">{item.label}</span>
                </div>

                <div className="flex items-center space-x-1.5">
                  {item.isCore && (
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      CORE ML
                    </span>
                  )}
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-gray-300 border border-slate-700">
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-4 h-4 text-sky-400" />}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Footer Info / Model Status */}
        <div className="p-4 border-t border-[#1F293D] bg-[#0A0F1D]">
          <div className="rounded-xl p-3 bg-[#11192C] border border-[#1E2A44] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400">ML Engine</span>
              <span className="text-emerald-400 font-mono text-[11px] flex items-center gap-1 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> XGBoost v3.4
              </span>
            </div>
            <div className="text-[11px] text-gray-400 leading-tight">
              Trained on simulated Ball Badminton telemetry with calibrated error bounds.
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
