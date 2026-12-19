import React, { useState, useEffect } from 'react';
import { 
  GitCompare, 
  Settings, 
  Crown, 
  X, 
  Download, 
  ChevronDown, 
  Globe, 
  BarChart3, 
  TrendingUp, 
  Zap, 
  Crosshair, 
  ShieldCheck,
  Check,
  Plus
} from 'lucide-react';
import { 
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis 
} from 'recharts';
import { fetchPlayers } from '../services/api';

// 3 Color Accents matching Reference UI (Image 1)
const PLAYER_THEMES = [
  {
    border: 'border-sky-400',
    borderHex: '#00E5FF',
    bgBadge: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
    dot: 'bg-sky-400',
    hex: '#00E5FF',
    fillHex: '#00E5FF'
  },
  {
    border: 'border-amber-400',
    borderHex: '#FF9F1C',
    bgBadge: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    dot: 'bg-amber-400',
    hex: '#FF9F1C',
    fillHex: '#FF9F1C'
  },
  {
    border: 'border-rose-500',
    borderHex: '#FF2A6D',
    bgBadge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    dot: 'bg-rose-500',
    hex: '#FF2A6D',
    fillHex: '#FF2A6D'
  }
];

export default function PlayerComparison() {
  const [allPlayers, setAllPlayers] = useState([]);
  const [selectedIds, setSelectedIds] = useState([1, 2, 3]); // Up to 3 players
  const [viewMode, setViewMode] = useState('attributes'); // 'attributes' | 'stats'
  const [scaleMode, setScaleMode] = useState('pctl'); // '1-20' | 'pctl'
  const [filterCategory, setFilterCategory] = useState('all'); // 'all' | 'attack' | 'pivot' | 'defence'

  useEffect(() => {
    loadPlayers();
  }, []);

  async function loadPlayers() {
    try {
      const list = await fetchPlayers();
      setAllPlayers(list);
      if (list.length >= 3) {
        setSelectedIds([list[0].id, list[1].id, list[2].id]);
      } else if (list.length >= 2) {
        setSelectedIds([list[0].id, list[1].id]);
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Selected player objects
  const players = selectedIds.map(id => allPlayers.find(p => p.id === id)).filter(Boolean);

  function handleRemovePlayer(indexToRemove) {
    if (selectedIds.length <= 2) {
      alert("A minimum of 2 players is recommended for comparison.");
      return;
    }
    setSelectedIds(selectedIds.filter((_, idx) => idx !== indexToRemove));
  }

  function handleAddPlayer(newId) {
    if (!newId || selectedIds.includes(parseInt(newId))) return;
    if (selectedIds.length >= 3) {
      // Replace last
      setSelectedIds([selectedIds[0], selectedIds[1], parseInt(newId)]);
    } else {
      setSelectedIds([...selectedIds, parseInt(newId)]);
    }
  }

  function handleChangePlayer(index, newId) {
    const updated = [...selectedIds];
    updated[index] = parseInt(newId);
    setSelectedIds(updated);
  }

  // Derive Radar Dimensions (Full 8-axis Ball Badminton attributes)
  const fullRadarAttributes = [
    { key: 'finishing', name: 'Smash Kill', cat: 'attack' },
    { key: 'threat', name: 'Attack Threat', cat: 'attack' },
    { key: 'decisive', name: 'Deuce Climax', cat: 'pivot' },
    { key: 'agility', name: 'Court Agility', cat: 'pivot' },
    { key: 'net_drop', name: 'Drop Precision', cat: 'attack' },
    { key: 'aerial', name: 'Jump Volley', cat: 'attack' },
    { key: 'retrieval', name: 'Deep Retrieval', cat: 'defence' },
    { key: 'service', name: 'Serve Efficacy', cat: 'defence' },
  ];

  const filteredAttributes = filterCategory === 'all' 
    ? fullRadarAttributes 
    : fullRadarAttributes.filter(a => a.cat === filterCategory);

  // Generate radar chart data
  const radarData = filteredAttributes.map(attr => {
    const item = { subject: attr.name };
    players.forEach((p, idx) => {
      let rawScore = 70;
      if (attr.key === 'finishing') rawScore = Math.min(98, p.avg_points_scored * 3.8);
      else if (attr.key === 'threat') rawScore = Math.min(97, p.overall_score * 0.98);
      else if (attr.key === 'decisive') rawScore = Math.min(96, p.win_percentage * 0.94 + 10);
      else if (attr.key === 'agility') rawScore = Math.min(95, p.overall_score * 0.95);
      else if (attr.key === 'net_drop') rawScore = Math.min(96, p.overall_score * 0.92);
      else if (attr.key === 'aerial') rawScore = Math.min(97, p.avg_points_scored * 3.7);
      else if (attr.key === 'retrieval') rawScore = Math.min(98, 100 - p.error_rate * 5.2);
      else if (attr.key === 'service') rawScore = Math.min(98, p.overall_score * 0.96);

      // Handle 1-20 vs Pctl (0-100)
      item[`p${idx}`] = scaleMode === '1-20' ? Math.round((rawScore / 100) * 20 * 10) / 10 : Math.round(rawScore);
    });
    return item;
  });

  // Calculate "Attributes Won" for the 3 players
  const winsCount = players.map(() => 0);
  radarData.forEach(row => {
    let maxVal = -1;
    let winningIdx = -1;
    let isDraw = false;
    players.forEach((_, idx) => {
      const val = row[`p${idx}`];
      if (val > maxVal) {
        maxVal = val;
        winningIdx = idx;
        isDraw = false;
      } else if (val === maxVal) {
        isDraw = true;
      }
    });
    if (!isDraw && winningIdx !== -1) {
      winsCount[winningIdx]++;
    }
  });

  return (
    <div className="space-y-6 pb-16 max-w-7xl mx-auto">
      {/* Top Attributes / Stats Toggle (Matching Image 1 top bar) */}
      <div className="flex justify-center">
        <div className="inline-flex p-1 bg-[#121927] border border-[#202C44] rounded-2xl shadow-xl">
          <button
            onClick={() => setViewMode('attributes')}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-semibold transition ${
              viewMode === 'attributes'
                ? 'bg-[#1C263D] text-white shadow-md border border-[#2B3B5C]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4 text-sky-400" />
            <span>Attributes</span>
          </button>
          <button
            onClick={() => setViewMode('stats')}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-semibold transition ${
              viewMode === 'stats'
                ? 'bg-[#1C263D] text-white shadow-md border border-[#2B3B5C]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-amber-400" />
            <span>Stats</span>
          </button>
        </div>
      </div>

      {/* Main Comparison Layout: Left Side Cards + Right Side Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* =========================================================================
            LEFT PANEL: COMPARE PLAYERS (4 COLS)
           ========================================================================= */}
        <div className="lg:col-span-4 bg-[#101726] border border-[#1E2B45] rounded-3xl p-6 shadow-2xl space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-white font-['Rajdhani'] tracking-tight">
              Compare Players
            </h2>
            <button className="p-2 rounded-xl bg-[#172238] hover:bg-[#202E4C] text-gray-400 hover:text-white transition">
              <Settings className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Select up to 3 players to compare their stats, percentiles, and performance trends.
          </p>

          {/* Scout / Academic Pro Badge */}
          <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#162035] border border-amber-500/20 text-xs text-amber-300 font-semibold">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>SCOUT</span>
            <span className="text-gray-400 font-normal text-[11px]">Unlimited comparisons</span>
          </div>

          {/* 3 Player Cards Stack (Matching Image 1!) */}
          <div className="space-y-3.5">
            {players.map((p, idx) => {
              const theme = PLAYER_THEMES[idx] || PLAYER_THEMES[0];
              return (
                <div
                  key={p.id}
                  className={`relative p-4 rounded-2xl bg-[#141C2E] border-2 ${theme.border} shadow-lg transition-all hover:bg-[#18233B]`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      {/* Circular Avatar with Glowing Border */}
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-md shrink-0"
                        style={{ backgroundColor: '#1A2640', border: `2px solid ${theme.borderHex}` }}
                      >
                        {p.name.split(' ').map(n => n[0]).join('')}
                      </div>

                      <div className="overflow-hidden">
                        <h4 className="text-sm font-bold text-white truncate">{p.name}</h4>
                        <div className="flex items-center space-x-1.5 text-[11px] text-gray-400 mt-0.5">
                          <span className="truncate">{p.team}</span>
                        </div>
                      </div>
                    </div>

                    {/* Remove 'x' button */}
                    <button
                      onClick={() => handleRemovePlayer(idx)}
                      className="p-1 rounded-lg text-gray-500 hover:text-white hover:bg-slate-700/40 transition"
                      title="Remove player"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* League / Season Dropdown Pill */}
                  <div className="mt-3 pt-2.5 border-t border-[#202D47] flex items-center justify-between">
                    <select
                      value={p.id}
                      onChange={(e) => handleChangePlayer(idx, e.target.value)}
                      className="bg-[#0D1422] border border-[#23314F] text-gray-300 rounded-lg px-2.5 py-1 text-[11px] font-medium focus:outline-hidden focus:border-sky-500 w-full cursor-pointer"
                    >
                      {allPlayers.map(item => (
                        <option key={item.id} value={item.id}>
                          {item.name} • {item.position.split('(')[0]} ({item.overall_score} pts)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}

            {/* Add 3rd Player Card Button if only 2 selected */}
            {selectedIds.length < 3 && (
              <div className="p-3 rounded-2xl border-2 border-dashed border-[#23314F] text-center">
                <select
                  onChange={(e) => handleAddPlayer(e.target.value)}
                  defaultValue=""
                  className="bg-transparent text-xs text-sky-400 font-semibold cursor-pointer w-full text-center focus:outline-hidden"
                >
                  <option value="" disabled>+ Add 3rd Player to Compare</option>
                  {allPlayers
                    .filter(item => !selectedIds.includes(item.id))
                    .map(item => (
                      <option key={item.id} value={item.id} className="bg-[#141C2E] text-white">
                        {item.name} ({item.position.split('(')[0]})
                      </option>
                    ))}
                </select>
              </div>
            )}
          </div>

          {/* Compare Players Solid Action Button (High-Contrast White button from Image 1) */}
          <button
            onClick={() => alert(`Synchronized multi-vector comparison for: ${players.map(p => p.name).join(' vs ')}`)}
            className="w-full py-3.5 bg-white hover:bg-gray-100 text-[#0B0F19] font-extrabold text-sm rounded-2xl shadow-xl transition cursor-pointer font-['Rajdhani'] tracking-wide"
          >
            Compare Players
          </button>
        </div>

        {/* =========================================================================
            RIGHT PANEL: ATTRIBUTE COMPARISON & MULTI-POLYGON RADAR (8 COLS)
           ========================================================================= */}
        <div className="lg:col-span-8 bg-[#101726] border border-[#1E2B45] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          
          {/* Header & Filter Controls Bar (Matching Image 1) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#1E2B45] gap-4">
            <h3 className="text-lg font-bold text-white font-['Rajdhani']">
              Attribute Comparison
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              {/* 1-20 vs Pctl Segmented Control */}
              <div className="flex bg-[#162035] rounded-xl p-0.5 border border-[#22314E] text-xs font-semibold">
                <button
                  onClick={() => setScaleMode('1-20')}
                  className={`px-3 py-1 rounded-lg transition ${
                    scaleMode === '1-20' ? 'bg-white text-black font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  1-20
                </button>
                <button
                  onClick={() => setScaleMode('pctl')}
                  className={`px-3 py-1 rounded-lg transition ${
                    scaleMode === 'pctl' ? 'bg-white text-black font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Pctl
                </button>
              </div>

              {/* Category Pills: Attack | Midfield (Pivot) | Defence | All */}
              <div className="flex bg-[#162035] rounded-xl p-0.5 border border-[#22314E] text-xs font-medium">
                <button
                  onClick={() => setFilterCategory('all')}
                  className={`px-3 py-1 rounded-lg transition ${
                    filterCategory === 'all' ? 'bg-[#253658] text-sky-300 font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterCategory('attack')}
                  className={`px-3 py-1 rounded-lg transition ${
                    filterCategory === 'attack' ? 'bg-[#253658] text-sky-300 font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Attack
                </button>
                <button
                  onClick={() => setFilterCategory('pivot')}
                  className={`px-3 py-1 rounded-lg transition ${
                    filterCategory === 'pivot' ? 'bg-[#253658] text-amber-300 font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Pivot
                </button>
                <button
                  onClick={() => setFilterCategory('defence')}
                  className={`px-3 py-1 rounded-lg transition ${
                    filterCategory === 'defence' ? 'bg-[#253658] text-rose-300 font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Defence
                </button>
              </div>

              {/* Download / Export Button */}
              <button 
                className="p-2 rounded-xl bg-[#162035] hover:bg-[#202E4C] text-gray-300 hover:text-white border border-[#22314E] transition"
                title="Download Comparison Report"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Big Multi-Player Spider/Radar Chart with Styled Polygons (Matching Image 1) */}
          <div className="h-80 sm:h-96 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#22304C" />
                <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={11} tick={{ fill: '#CBD5E1', fontSize: 11 }} />
                <PolarRadiusAxis 
                  stroke="#334668" 
                  angle={30} 
                  domain={scaleMode === '1-20' ? [0, 20] : [0, 100]} 
                  fontSize={10} 
                />
                
                {players.map((p, idx) => {
                  const theme = PLAYER_THEMES[idx] || PLAYER_THEMES[0];
                  return (
                    <Radar
                      key={p.id}
                      name={`${p.name} (${p.team})`}
                      dataKey={`p${idx}`}
                      stroke={theme.borderHex}
                      strokeWidth={2.5}
                      fill={theme.fillHex}
                      fillOpacity={0.2}
                      dot={{ r: 4, fill: theme.borderHex, stroke: '#FFF', strokeWidth: 1.5 }}
                    />
                  );
                })}
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0A101D', 
                    borderColor: '#2A3C5E', 
                    borderRadius: '12px', 
                    color: '#FFF', 
                    fontSize: '12px' 
                  }} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Dots Legend Row (Matching Image 1) */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold pt-2">
            {players.map((p, idx) => {
              const theme = PLAYER_THEMES[idx] || PLAYER_THEMES[0];
              return (
                <div key={p.id} className="flex items-center space-x-2">
                  <span className={`w-3 h-3 rounded-full ${theme.dot} ring-2 ring-white/20`} />
                  <span className="text-white">{p.name}</span>
                  <span className="text-gray-400 font-normal">({p.team})</span>
                </div>
              );
            })}
          </div>

          {/* "ATTRIBUTES WON (OF 8)" Progress Segment Bar (Matching Image 1!) */}
          <div className="p-5 rounded-2xl bg-[#0D1422] border border-[#1E2B45] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-400 font-semibold tracking-wider uppercase text-[10px]">
                ATTRIBUTES WON (OF {filteredAttributes.length})
              </span>
              <span className="text-gray-400 text-[11px] font-mono">
                Multi-metric dominance
              </span>
            </div>

            {/* Segmented Color Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-3 rounded-full overflow-hidden bg-[#162035] flex p-0.5 space-x-1">
                {players.map((p, idx) => {
                  const theme = PLAYER_THEMES[idx] || PLAYER_THEMES[0];
                  const count = winsCount[idx] || 0;
                  const total = filteredAttributes.length || 1;
                  const pct = Math.max(5, (count / total) * 100);
                  return (
                    <div
                      key={p.id}
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${pct}%`, 
                        backgroundColor: theme.borderHex 
                      }}
                      title={`${p.name}: ${count} metrics won`}
                    />
                  );
                })}
              </div>

              {/* Numbers under bar */}
              <div className="flex justify-between items-center text-xs pt-1 px-1">
                {players.map((p, idx) => {
                  const theme = PLAYER_THEMES[idx] || PLAYER_THEMES[0];
                  return (
                    <div key={p.id} className="text-center">
                      <span className="text-lg font-black font-['Rajdhani']" style={{ color: theme.borderHex }}>
                        {winsCount[idx]}
                      </span>
                      <span className="text-[10px] text-gray-400 ml-1.5">{p.name.split(' ')[0]}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Biggest Edges Badges (Matching Image 1!) */}
            <div className="pt-3 border-t border-[#1C273D] space-y-2">
              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                Biggest Edges
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  +12.4% Net Smash Kill
                </span>
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                  +18.1% Deep Base Retrieval
                </span>
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-400/30">
                  +6.5% Serving Precision
                </span>
              </div>
            </div>
          </div>

          {/* ATTACKING / DEFENDING TELEMETRY DETAIL TABLE */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Attribute Breakdown Matrix
            </h4>

            <div className="overflow-x-auto rounded-xl border border-[#1E2B45] bg-[#0D1422]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#141C2E] text-gray-400 text-[10px] uppercase border-b border-[#1E2B45]">
                  <tr>
                    <th className="py-2.5 px-3">Metric Dimension</th>
                    {players.map((p, idx) => {
                      const theme = PLAYER_THEMES[idx] || PLAYER_THEMES[0];
                      return (
                        <th key={p.id} className="py-2.5 px-3 text-center" style={{ color: theme.borderHex }}>
                          {p.name.split(' ')[0]}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#18233A] text-gray-200">
                  {radarData.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#121A2C]">
                      <td className="py-2.5 px-3 font-semibold text-gray-300">
                        {row.subject}
                      </td>
                      {players.map((p, pIdx) => (
                        <td key={p.id} className="py-2.5 px-3 text-center font-mono font-bold">
                          {row[`p${pIdx}`]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
