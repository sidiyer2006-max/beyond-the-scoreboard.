import React, { useState } from 'react';
import { Crosshair, Eye, Flame, MapPin, Zap } from 'lucide-react';

export default function CourtHeatmap({ playerPosition = 'All', playerName = 'Squad Overview' }) {
  const [activeZone, setActiveZone] = useState('attack');
  const [showShots, setShowShots] = useState(true);

  // Position-specific coordinate centers on a 12m x 24m court (drawn horizontally or vertically)
  // Let's draw standard horizontal indoor/outdoor Ball Badminton court: 24m long x 12m wide
  return (
    <div className="relative rounded-2xl overflow-hidden bg-[#0A101D] border border-[#1E2B45] p-4 shadow-2xl">
      {/* Court Header Bar */}
      <div className="flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-[#1A263D] gap-2">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-xs font-bold text-white tracking-wide uppercase font-['Rajdhani']">
            Tactical Court Coverage & Shot Spray
          </span>
          <span className="text-[10px] text-gray-400 font-mono">12m × 24m Regulated Court</span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex bg-[#121A2C] rounded-lg p-0.5 border border-[#1E2B45] text-[10px]">
            <button
              onClick={() => setActiveZone('attack')}
              className={`px-2.5 py-1 rounded-md font-medium transition ${
                activeZone === 'attack' ? 'bg-sky-500 text-white shadow-xs' : 'text-gray-400 hover:text-white'
              }`}
            >
              Smash Zone
            </button>
            <button
              onClick={() => setActiveZone('pivot')}
              className={`px-2.5 py-1 rounded-md font-medium transition ${
                activeZone === 'pivot' ? 'bg-amber-500 text-white shadow-xs' : 'text-gray-400 hover:text-white'
              }`}
            >
              Pivot Hub
            </button>
            <button
              onClick={() => setActiveZone('defense')}
              className={`px-2.5 py-1 rounded-md font-medium transition ${
                activeZone === 'defense' ? 'bg-rose-500 text-white shadow-xs' : 'text-gray-400 hover:text-white'
              }`}
            >
              Deep Base
            </button>
          </div>

          <button
            onClick={() => setShowShots(!showShots)}
            className={`p-1.5 rounded-lg border text-xs transition flex items-center gap-1 ${
              showShots ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-[#151F33] border-[#22314E] text-gray-400'
            }`}
            title="Toggle Shot Trajectories"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Ball Badminton Pitch / Court Canvas */}
      <div className="relative w-full aspect-16/9 rounded-xl overflow-hidden bg-radial from-[#123824] via-[#0B2517] to-[#06180E] border-2 border-emerald-600/40 shadow-inner flex items-center justify-center">
        {/* Subtle grass/turf lines */}
        <div className="absolute inset-0 opacity-15 bg-[repeating-linear-gradient(90deg,transparent,transparent_40px,rgba(255,255,255,0.08)_40px,rgba(255,255,255,0.08)_80px)] pointer-events-none" />

        {/* Boundary Lines (12m x 24m) */}
        <div className="absolute inset-4 sm:inset-6 border-2 border-white/80 rounded-xs pointer-events-none">
          {/* Center Net Line (Net divides court into two 12m x 12m squares) */}
          <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-amber-400 shadow-sm shadow-amber-400/50">
            <span className="absolute -top-4 -translate-x-1/2 text-[9px] font-bold text-amber-400 tracking-wider font-mono">
              NET (1.83m)
            </span>
          </div>

          {/* Left Crease Line / Service Court */}
          <div className="absolute top-0 bottom-0 left-[25%] w-px border-l border-dashed border-white/40" />

          {/* Right Crease Line / Service Court */}
          <div className="absolute top-0 bottom-0 right-[25%] w-px border-r border-dashed border-white/40" />

          {/* Center Dividing Court Line (Horizontal) */}
          <div className="absolute left-0 right-0 top-1/2 h-px bg-white/40" />

          {/* Center Circle / Service Box Marker */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white" />
        </div>

        {/* Tactical Position Labels */}
        <div className="absolute inset-4 sm:inset-6 pointer-events-none text-[9px] font-bold text-white/70 select-none">
          {/* Opponent Court (Left half) */}
          <div className="absolute top-3 left-4 text-emerald-300/60 uppercase font-mono tracking-wider">
            Opponent Zone
          </div>

          {/* Home Team 5 Ball Badminton Positions (Right half) */}
          {/* Right Wing (Top Right Front) */}
          <div className="absolute top-[20%] left-[58%] text-center">
            <div className="w-6 h-6 rounded-full bg-sky-500/80 text-white flex items-center justify-center font-bold text-[10px] mx-auto shadow-md">
              RW
            </div>
            <span className="text-[8px] text-sky-200 mt-0.5 block font-mono">Right Wing</span>
          </div>

          {/* Left Wing (Bottom Right Front) */}
          <div className="absolute bottom-[20%] left-[58%] text-center">
            <div className="w-6 h-6 rounded-full bg-sky-500/80 text-white flex items-center justify-center font-bold text-[10px] mx-auto shadow-md">
              LW
            </div>
            <span className="text-[8px] text-sky-200 mt-0.5 block font-mono">Left Wing</span>
          </div>

          {/* Center Pivot (Middle Right) */}
          <div className="absolute top-1/2 -translate-y-1/2 left-[70%] text-center">
            <div className="w-7 h-7 rounded-full bg-amber-500 text-black flex items-center justify-center font-black text-[11px] mx-auto shadow-lg shadow-amber-500/40">
              CP
            </div>
            <span className="text-[8px] text-amber-200 mt-0.5 block font-mono font-bold">Center Pivot</span>
          </div>

          {/* Right Base (Top Deep Court) */}
          <div className="absolute top-[20%] right-3 sm:right-6 text-center">
            <div className="w-6 h-6 rounded-full bg-rose-500/80 text-white flex items-center justify-center font-bold text-[10px] mx-auto shadow-md">
              RB
            </div>
            <span className="text-[8px] text-rose-200 mt-0.5 block font-mono">Right Base</span>
          </div>

          {/* Left Base (Bottom Deep Court) */}
          <div className="absolute bottom-[20%] right-3 sm:right-6 text-center">
            <div className="w-6 h-6 rounded-full bg-rose-500/80 text-white flex items-center justify-center font-bold text-[10px] mx-auto shadow-md">
              LB
            </div>
            <span className="text-[8px] text-rose-200 mt-0.5 block font-mono">Left Base</span>
          </div>
        </div>

        {/* Dynamic Colorful Heatmap Gradient Blobs (Inspired by Image 2!) */}
        <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-75">
          {activeZone === 'attack' && (
            <>
              {/* Hot core in Net smash area */}
              <div className="absolute top-[25%] left-[45%] w-48 h-36 rounded-full bg-radial from-red-500 via-yellow-400 to-transparent blur-xl opacity-90 animate-pulse" />
              <div className="absolute bottom-[25%] left-[48%] w-44 h-32 rounded-full bg-radial from-orange-500 via-amber-300 to-transparent blur-lg opacity-85" />
              <div className="absolute top-1/2 -translate-y-1/2 left-[40%] w-60 h-44 rounded-full bg-radial from-emerald-400 via-cyan-400 to-transparent blur-2xl opacity-60" />
            </>
          )}

          {activeZone === 'pivot' && (
            <>
              {/* Mid-court interception hub */}
              <div className="absolute top-1/2 -translate-y-1/2 left-[65%] w-56 h-48 rounded-full bg-radial from-red-500 via-amber-400 to-transparent blur-xl opacity-90" />
              <div className="absolute top-1/2 -translate-y-1/2 left-[55%] w-72 h-56 rounded-full bg-radial from-cyan-400 via-blue-500 to-transparent blur-2xl opacity-50" />
            </>
          )}

          {activeZone === 'defense' && (
            <>
              {/* Deep base court retrievals */}
              <div className="absolute top-[25%] right-[10%] w-48 h-36 rounded-full bg-radial from-rose-500 via-amber-400 to-transparent blur-xl opacity-90" />
              <div className="absolute bottom-[25%] right-[10%] w-48 h-36 rounded-full bg-radial from-purple-500 via-rose-400 to-transparent blur-xl opacity-85" />
              <div className="absolute top-1/2 -translate-y-1/2 right-[18%] w-64 h-52 rounded-full bg-radial from-sky-400 via-teal-400 to-transparent blur-2xl opacity-55" />
            </>
          )}
        </div>

        {/* Shot Trajectory Spray Vectors (Wool Ball points) */}
        {showShots && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            {/* Smashes crossing net */}
            <path d="M 320,120 Q 250,80 140,70" fill="none" stroke="#FBBF24" strokeWidth="2" strokeDasharray="3,3" opacity="0.8" />
            <circle cx="140" cy="70" r="4" fill="#EF4444" stroke="#FFF" strokeWidth="1.5" />

            <path d="M 340,160 Q 240,150 110,140" fill="none" stroke="#FBBF24" strokeWidth="2.5" opacity="0.9" />
            <circle cx="110" cy="140" r="4.5" fill="#EF4444" stroke="#FFF" strokeWidth="1.5" />

            <path d="M 320,200 Q 220,220 130,230" fill="none" stroke="#FBBF24" strokeWidth="2" strokeDasharray="3,3" opacity="0.8" />
            <circle cx="130" cy="230" r="4" fill="#EF4444" stroke="#FFF" strokeWidth="1.5" />

            {/* Cross-court drops */}
            <path d="M 350,130 Q 230,190 180,210" fill="none" stroke="#38BDF8" strokeWidth="1.8" opacity="0.75" />
            <circle cx="180" cy="210" r="3.5" fill="#38BDF8" stroke="#FFF" strokeWidth="1" />
          </svg>
        )}
      </div>

      {/* Bottom Mini Metrics Bar */}
      <div className="grid grid-cols-4 gap-2 pt-3 mt-3 border-t border-[#1A263D] text-center text-xs">
        <div className="p-2 rounded-lg bg-[#0E1729]">
          <div className="text-[10px] text-gray-400 uppercase">Court Coverage</div>
          <div className="font-mono font-bold text-emerald-400 text-sm mt-0.5">88.4%</div>
        </div>
        <div className="p-2 rounded-lg bg-[#0E1729]">
          <div className="text-[10px] text-gray-400 uppercase">Smash Conversions</div>
          <div className="font-mono font-bold text-amber-400 text-sm mt-0.5">24 / 29 pts</div>
        </div>
        <div className="p-2 rounded-lg bg-[#0E1729]">
          <div className="text-[10px] text-gray-400 uppercase">Net Interceptions</div>
          <div className="font-mono font-bold text-sky-400 text-sm mt-0.5">14 Kills</div>
        </div>
        <div className="p-2 rounded-lg bg-[#0E1729]">
          <div className="text-[10px] text-gray-400 uppercase">Deep Baseline Clear</div>
          <div className="font-mono font-bold text-rose-400 text-sm mt-0.5">92.1%</div>
        </div>
      </div>
    </div>
  );
}
