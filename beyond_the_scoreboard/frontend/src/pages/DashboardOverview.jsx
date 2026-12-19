import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Trophy, 
  TrendingUp, 
  Award, 
  Cpu, 
  Swords, 
  ShieldCheck, 
  ArrowUpRight,
  Sparkles,
  ChevronRight,
  Crosshair,
  Zap,
  Flame,
  Activity
} from 'lucide-react';
import { 
  BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell, 
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { fetchDashboardStats } from '../services/api';
import CourtHeatmap from '../components/CourtHeatmap';

const CATEGORY_COLORS = {
  'Elite Performer': '#10B981',
  'Advanced Performer': '#3B82F6',
  'Intermediate Performer': '#F59E0B',
  'Developing Performer': '#EF4444'
};

export default function DashboardOverview({ onSelectPlayer, onSelectMatch, setActiveTab }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      setLoading(true);
      const res = await fetchDashboardStats();
      setData(res);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Could not load dashboard data. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm">Aggregating Ball Badminton telemetry...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center bg-[#151D2E] border border-red-500/20 rounded-2xl max-w-xl mx-auto my-12">
        <p className="text-red-400 font-medium mb-4">{error || 'Failed to load telemetry'}</p>
        <button 
          onClick={loadStats}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-sm rounded-lg font-medium transition"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Mac-Style Header Window Bar (Inspired by Image 2!) */}
      <div className="flex items-center justify-between px-5 py-3 rounded-2xl bg-[#0D1424] border border-[#1A263D] shadow-lg">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-[#EF4444] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#F59E0B] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#10B981] inline-block"></span>
          <span className="text-xs font-mono font-bold text-gray-300 ml-3">
            Ball Badminton Player Analytics Command Dashboard
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs font-mono">
          <span className="text-emerald-400 flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            LIVE TELEMETRY
          </span>
          <span className="text-gray-500">|</span>
          <span className="text-gray-400">MODEL: XGBOOST v3.4</span>
        </div>
      </div>

      {/* 1. TOP STATS ROW (Matching Image 2 Header Metrics) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-[#101726] border border-[#1E2B45] rounded-2xl p-4 shadow-md">
          <div className="text-[10px] text-gray-400 uppercase font-semibold">Players Analyzed</div>
          <div className="text-2xl font-black text-white font-['Rajdhani'] mt-1">{data.total_players}</div>
          <div className="text-[10px] text-sky-400 mt-0.5">5 Squad Positions</div>
        </div>

        <div className="bg-[#101726] border border-[#1E2B45] rounded-2xl p-4 shadow-md">
          <div className="text-[10px] text-gray-400 uppercase font-semibold">Matches Recorded</div>
          <div className="text-2xl font-black text-amber-400 font-['Rajdhani'] mt-1">{data.total_matches}</div>
          <div className="text-[10px] text-gray-400 mt-0.5">29-Pt Sets</div>
        </div>

        <div className="bg-[#101726] border border-[#1E2B45] rounded-2xl p-4 shadow-md">
          <div className="text-[10px] text-gray-400 uppercase font-semibold">Total Points Won</div>
          <div className="text-2xl font-black text-emerald-400 font-['Rajdhani'] mt-1">4,590</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">+14% vs Regional</div>
        </div>

        <div className="bg-[#101726] border border-[#1E2B45] rounded-2xl p-4 shadow-md">
          <div className="text-[10px] text-gray-400 uppercase font-semibold">Avg Player Index</div>
          <div className="text-2xl font-black text-white font-['Rajdhani'] mt-1">{data.avg_performance_score}</div>
          <div className="text-[10px] text-sky-400 mt-0.5">Normalized /100</div>
        </div>

        <div className="bg-[#101726] border border-[#1E2B45] rounded-2xl p-4 shadow-md">
          <div className="text-[10px] text-gray-400 uppercase font-semibold">Attack Multiplier</div>
          <div className="text-2xl font-black text-purple-400 font-['Rajdhani'] mt-1">4.39x</div>
          <div className="text-[10px] text-purple-400 mt-0.5">Net Kill Ratio</div>
        </div>

        <div className="bg-linear-to-br from-[#101726] to-[#162544] border border-sky-500/40 rounded-2xl p-4 shadow-md">
          <div className="text-[10px] text-sky-300 uppercase font-semibold">XGBoost Accuracy</div>
          <div className="text-2xl font-black text-white font-['Rajdhani'] mt-1">
            {(data.model_accuracy?.r2_score * 100).toFixed(1)}%
          </div>
          <div className="text-[10px] text-emerald-400 mt-0.5">R² Fit Index</div>
        </div>
      </div>

      {/* 2. CENTERPIECE: TACTICAL COURT HEATMAP + CIRCULAR RADIAL METERS (Inspired by Image 2!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Top Players Stack (3 Cols) */}
        <div className="lg:col-span-3 bg-[#101726] border border-[#1E2B45] rounded-3xl p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#1A263D]">
            <div>
              <h3 className="text-sm font-bold text-white font-['Rajdhani']">Squad Roster</h3>
              <p className="text-[10px] text-gray-400">Elite Ball Badminton Talents</p>
            </div>
            <button
              onClick={() => setActiveTab('players')}
              className="text-[10px] text-sky-400 hover:text-sky-300 font-semibold"
            >
              All &rarr;
            </button>
          </div>

          <div className="space-y-2.5">
            {data.top_players.map((player) => (
              <div
                key={player.id}
                onClick={() => onSelectPlayer(player.id)}
                className="p-3 rounded-2xl bg-[#141C2E] hover:bg-[#1A253E] border border-[#1E2B45] hover:border-sky-500/40 transition cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-full bg-linear-to-tr from-sky-600 to-indigo-600 flex items-center justify-center font-bold text-xs text-white shrink-0">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-white truncate">{player.name}</div>
                    <div className="text-[10px] text-gray-400 truncate">{player.position.split('(')[0]}</div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-black text-amber-400 font-['Rajdhani']">
                    {player.overall_score}
                  </span>
                  <div className="text-[8px] text-gray-400 uppercase">pts</div>
                </div>
              </div>
            ))}
          </div>

          {/* MVP Highlight Card */}
          {data.highest_scoring_player && (
            <div className="p-4 rounded-2xl bg-linear-to-br from-[#162238] to-[#25201A] border border-amber-500/30 space-y-1">
              <div className="flex items-center justify-between text-xs text-amber-400 font-semibold">
                <span className="flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" /> MVP Athlete
                </span>
                <span className="text-sm font-black font-['Rajdhani']">{data.highest_scoring_player.overall_score}</span>
              </div>
              <div className="font-bold text-white text-xs">{data.highest_scoring_player.name}</div>
              <div className="text-[10px] text-gray-400">{data.highest_scoring_player.team}</div>
            </div>
          )}
        </div>

        {/* Center: Interactive Tactical Court Heatmap (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <CourtHeatmap />
        </div>

        {/* Right Side: Circular Gauge + Accuracy Telemetry (3 Cols) */}
        <div className="lg:col-span-3 bg-[#101726] border border-[#1E2B45] rounded-3xl p-5 shadow-2xl space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white font-['Rajdhani']">Performance Index</h3>
            <p className="text-[10px] text-gray-400">Team Aggregate Rating</p>
          </div>

          {/* Radial Circular Meter (Matching Image 2!) */}
          <div className="relative flex flex-col items-center justify-center p-4 rounded-2xl bg-[#0D1422] border border-[#1E2B45]">
            <div className="w-36 h-36 rounded-full flex items-center justify-center border-8 border-sky-500/20 relative shadow-inner">
              <div className="w-28 h-28 rounded-full border-4 border-amber-400 border-t-transparent border-r-transparent rotate-45 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white font-['Rajdhani'] tracking-tight">
                  85,770
                </span>
                <span className="text-[9px] text-gray-400 font-mono tracking-widest uppercase mt-0.5">
                  INDEX SCORE
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full mt-4 pt-3 border-t border-[#1C273D] text-center text-xs">
              <div>
                <div className="text-[10px] text-gray-400">Set Wins</div>
                <div className="font-mono font-bold text-emerald-400 text-sm">350 sets</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-400">Win Rate</div>
                <div className="font-mono font-bold text-amber-400 text-sm">75.8%</div>
              </div>
            </div>
          </div>

          {/* Shot Accuracy & Conversion Metrics */}
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-[#141C2E] border border-[#1E2B45] flex items-center justify-between text-xs">
              <div>
                <div className="text-gray-400 text-[10px]">Shot Accuracy</div>
                <div className="font-bold text-white text-sm">303x <span className="text-[10px] text-emerald-400 font-normal">On Target</span></div>
              </div>
              <div className="text-right">
                <span className="font-mono text-emerald-400 font-bold">248%</span>
                <div className="text-[9px] text-gray-400">Efficiency</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#141C2E] border border-[#1E2B45] flex items-center justify-between text-xs">
              <div>
                <div className="text-gray-400 text-[10px]">Smash Conversion</div>
                <div className="font-bold text-white text-sm">285%</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                  Dominant
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MULTI-CHART ANALYTICS ROW (Line Trends, Bar Histogram, Radar Superposition) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart: Match Performance Trends */}
        <div className="bg-[#101726] border border-[#1E2B45] rounded-3xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Chronological Match Trends</h3>
              <p className="text-[10px] text-gray-400">Winning vs Opponent ratings over timeline</p>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#162035] text-emerald-400 font-mono">
              Timeline
            </span>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.match_trends}>
                <XAxis dataKey="match" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} domain={[50, 100]} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#243350', borderRadius: '8px', color: '#fff', fontSize: '11px' }} />
                <Line type="monotone" dataKey="winner_score" stroke="#00F59B" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="opponent_score" stroke="#FF2A6D" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Performance Score Distribution */}
        <div className="bg-[#101726] border border-[#1E2B45] rounded-3xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Roster Score Distribution</h3>
              <p className="text-[10px] text-gray-400">Histogram across 4 performance tiers</p>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#162035] text-sky-400 font-mono">
              Histogram
            </span>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.performance_distribution}>
                <XAxis dataKey="range" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#243350', borderRadius: '8px', color: '#fff', fontSize: '11px' }} />
                <Bar dataKey="count" fill="#00E5FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart: 6-Axis Skill Benchmark */}
        <div className="bg-[#101726] border border-[#1E2B45] rounded-3xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-white">Skill Radar Benchmark</h3>
              <p className="text-[10px] text-gray-400">Top Performer vs Regional Average</p>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#162035] text-amber-400 font-mono">
              Multivariate
            </span>
          </div>

          <div className="h-56 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={data.radar_comparison}>
                <PolarGrid stroke="#22304C" />
                <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={9} />
                <PolarRadiusAxis stroke="#334668" angle={30} domain={[0, 100]} fontSize={8} />
                <Radar name="MVP" dataKey="top_player" stroke="#00E5FF" fill="#00E5FF" fillOpacity={0.4} />
                <Radar name="Average" dataKey="team_average" stroke="#FF9F1C" fill="#FF9F1C" fillOpacity={0.2} />
                <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#243350', borderRadius: '8px', color: '#fff', fontSize: '11px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
