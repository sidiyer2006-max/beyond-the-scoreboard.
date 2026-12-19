import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Award, 
  ShieldCheck, 
  Zap, 
  CheckCircle, 
  Info, 
  TrendingUp, 
  Sliders,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { 
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip, Legend 
} from 'recharts';
import { fetchPlayers, fetchPlayerEvaluation } from '../services/api';

export default function PerformanceEvaluation({ initialPlayerId }) {
  const [players, setPlayers] = useState([]);
  const [selectedPlayerId, setSelectedPlayerId] = useState(initialPlayerId || null);
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlayersList();
  }, []);

  useEffect(() => {
    if (initialPlayerId) {
      setSelectedPlayerId(initialPlayerId);
    }
  }, [initialPlayerId]);

  useEffect(() => {
    if (selectedPlayerId) {
      loadEvaluation(selectedPlayerId);
    }
  }, [selectedPlayerId]);

  async function loadPlayersList() {
    try {
      const list = await fetchPlayers();
      setPlayers(list);
      if (list.length > 0 && !selectedPlayerId) {
        setSelectedPlayerId(list[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function loadEvaluation(id) {
    try {
      setLoading(true);
      const data = await fetchPlayerEvaluation(id);
      setEvaluation(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading && !evaluation) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-3">
        <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-xs">Computing multi-factor performance index...</p>
      </div>
    );
  }

  const p = evaluation?.player;
  const tier = evaluation?.tier_classification;

  return (
    <div className="space-y-8 pb-12">
      {/* 1. PLAYER SELECTOR HEADER */}
      <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
            Select Player to Evaluate
          </label>
          <div className="relative">
            <select
              value={selectedPlayerId || ''}
              onChange={(e) => setSelectedPlayerId(parseInt(e.target.value))}
              className="bg-[#17223B] border border-[#233150] rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-hidden focus:border-sky-500 cursor-pointer w-full md:w-96"
            >
              {players.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.player_code} • {item.name} ({item.position.split('(')[0]}) - {item.overall_score} pts
                </option>
              ))}
            </select>
          </div>
        </div>

        {p && (
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-linear-to-tr from-sky-500 to-amber-500 flex items-center justify-center text-lg font-bold text-white shadow-md">
              {p.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="text-base font-bold text-white">{p.name}</div>
              <div className="text-xs text-gray-400">{p.position} • {p.team}</div>
            </div>
          </div>
        )}
      </div>

      {evaluation && (
        <>
          {/* 2. OVERALL SCORE & CLASSIFICATION SUMMARY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Overall Score Card */}
            <div className="bg-linear-to-br from-[#121A2D] via-[#17223B] to-[#121A2D] border border-sky-500/30 rounded-2xl p-6 shadow-lg relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl"></div>
              <div>
                <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  Overall Performance Score
                </span>
                <div className="flex items-baseline space-x-2 mt-2">
                  <span className="text-5xl font-black text-amber-400 font-['Rajdhani']">
                    {evaluation.overall_score}
                  </span>
                  <span className="text-sm text-gray-400">/ 100</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#233150] text-xs text-gray-300 space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-400">Calculated Weighted Index:</span>
                  <span className="font-mono text-emerald-400 font-bold">{evaluation.computed_score} pts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sampled Match Records:</span>
                  <span className="font-mono text-white">{evaluation.match_count_sampled} matches</span>
                </div>
              </div>
            </div>

            {/* Performance Classification Card */}
            <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-lg flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Prototype Classification Tier
                </span>
                <div className="mt-2 flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
                    tier?.category === 'Elite Performer' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                    tier?.category === 'Advanced Performer' ? 'bg-blue-500/20 text-blue-300 border-blue-500/40' :
                    tier?.category === 'Intermediate Performer' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                    'bg-red-500/20 text-red-300 border-red-500/40'
                  }`}>
                    {tier?.category}
                  </span>
                  <span className="text-xs text-gray-400 font-semibold">{tier?.tier}</span>
                </div>
                <p className="text-xs text-gray-300 mt-3 leading-relaxed">
                  {tier?.description}
                </p>
              </div>

              <div className="mt-4 text-[10px] text-gray-500 italic border-t border-[#1E293B] pt-2">
                * Categories are prototype-defined benchmarks designed for Ball Badminton performance assessment.
              </div>
            </div>

            {/* Technical Skill Composite */}
            <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-lg flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Technical Skill Score
                </span>
                <div className="flex items-baseline space-x-2 mt-2">
                  <span className="text-4xl font-extrabold text-sky-400 font-['Rajdhani']">
                    {evaluation.technical_skill_score}
                  </span>
                  <span className="text-xs text-gray-400">/ 100</span>
                </div>
                <p className="text-xs text-gray-300 mt-2">
                  Harmonic composite measuring attacking penetration, deep court defense, and serve precision.
                </p>
              </div>

              <div className="w-full bg-[#1A2640] h-2.5 rounded-full overflow-hidden mt-4">
                <div 
                  className="bg-linear-to-r from-sky-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${evaluation.technical_skill_score}%` }}
                />
              </div>
            </div>
          </div>

          {/* 3. RADAR VISUALIZATION & 6 INDIVIDUAL CORE METRICS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Radar Chart (5 cols) */}
            <div className="lg:col-span-5 bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-white">6-Axis Performance Radar</h3>
                <p className="text-xs text-gray-400">Visual mapping against competitive tournament benchmark</p>
              </div>

              <div className="h-72 flex items-center justify-center my-2">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={evaluation.radar_data}>
                    <PolarGrid stroke="#263554" />
                    <PolarAngleAxis dataKey="metric" stroke="#94A3B8" fontSize={10} />
                    <PolarRadiusAxis stroke="#475569" angle={30} domain={[0, 100]} fontSize={10} />
                    <Radar name={p.name} dataKey="player_score" stroke="#0EA5E9" fill="#0EA5E9" fillOpacity={0.4} />
                    <Radar name="Benchmark" dataKey="benchmark" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="text-[11px] text-gray-400 text-center">
                Blue polygon reflects athlete proficiency; gold ring outlines expected regional standards.
              </div>
            </div>

            {/* Individual Normalized Metrics (7 cols) */}
            <div className="lg:col-span-7 bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-4">
              <div>
                <h3 className="text-base font-bold text-white">Individual Metric Breakdown</h3>
                <p className="text-xs text-gray-400">Normalized 0–100 scale parameters derived from telemetry</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Serving Efficiency */}
                <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-medium">Serving Efficiency</span>
                    <span className="font-mono font-bold text-sky-400">{evaluation.serving_efficiency}%</span>
                  </div>
                  <div className="w-full bg-[#0D1424] h-2 rounded-full overflow-hidden mt-2">
                    <div className="bg-sky-500 h-full" style={{ width: `${evaluation.serving_efficiency}%` }} />
                  </div>
                </div>

                {/* Rally Effectiveness */}
                <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-medium">Rally Effectiveness</span>
                    <span className="font-mono font-bold text-emerald-400">{evaluation.rally_effectiveness}%</span>
                  </div>
                  <div className="w-full bg-[#0D1424] h-2 rounded-full overflow-hidden mt-2">
                    <div className="bg-emerald-500 h-full" style={{ width: `${evaluation.rally_effectiveness}%` }} />
                  </div>
                </div>

                {/* Attack Efficiency */}
                <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-medium">Attack Efficiency</span>
                    <span className="font-mono font-bold text-amber-400">{evaluation.attack_efficiency}%</span>
                  </div>
                  <div className="w-full bg-[#0D1424] h-2 rounded-full overflow-hidden mt-2">
                    <div className="bg-amber-500 h-full" style={{ width: `${evaluation.attack_efficiency}%` }} />
                  </div>
                </div>

                {/* Defensive Performance */}
                <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-medium">Defensive Performance</span>
                    <span className="font-mono font-bold text-indigo-400">{evaluation.defensive_performance}%</span>
                  </div>
                  <div className="w-full bg-[#0D1424] h-2 rounded-full overflow-hidden mt-2">
                    <div className="bg-indigo-500 h-full" style={{ width: `${evaluation.defensive_performance}%` }} />
                  </div>
                </div>

                {/* Error Management */}
                <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-medium">Error Management</span>
                    <span className="font-mono font-bold text-teal-400">{evaluation.error_management}%</span>
                  </div>
                  <div className="w-full bg-[#0D1424] h-2 rounded-full overflow-hidden mt-2">
                    <div className="bg-teal-500 h-full" style={{ width: `${evaluation.error_management}%` }} />
                  </div>
                </div>

                {/* Match Consistency */}
                <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-medium">Match Consistency</span>
                    <span className="font-mono font-bold text-purple-400">{evaluation.match_consistency}%</span>
                  </div>
                  <div className="w-full bg-[#0D1424] h-2 rounded-full overflow-hidden mt-2">
                    <div className="bg-purple-500 h-full" style={{ width: `${evaluation.match_consistency}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4. TRANSPARENT SCORING MECHANISM & METRIC CONTRIBUTIONS */}
          <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md">
            <div className="mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-sky-400" />
                <span>Transparent Scoring Contribution Mechanism</span>
              </h3>
              <p className="text-xs text-gray-400">
                Mathematical breakdown explaining why this player achieved a rating of <span className="text-amber-400 font-bold">{evaluation.overall_score}</span>
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0D1424] text-gray-400 uppercase tracking-wider text-[10px] border-b border-[#1E293B]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Evaluation Metric</th>
                    <th className="py-3 px-3 font-semibold text-center">Observed Score (0-100)</th>
                    <th className="py-3 px-3 font-semibold text-center">Assigned Weight (%)</th>
                    <th className="py-3 px-3 font-semibold text-center">Score Contribution</th>
                    <th className="py-3 px-4 font-semibold">Analytical Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A2640] text-gray-200">
                  {evaluation.metric_contributions.map((c, i) => (
                    <tr key={i} className="hover:bg-[#16223B]/60 transition">
                      <td className="py-3 px-4 font-semibold text-white">
                        {c.metric}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-sky-400">
                        {c.score}
                      </td>
                      <td className="py-3 px-3 text-center font-mono text-gray-400">
                        {c.weight}%
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-amber-400">
                        +{c.weighted_value} pts
                      </td>
                      <td className="py-3 px-4 text-gray-400 text-[11px]">
                        {c.metric === 'Serving Efficiency' && 'Measures underhand/lob first-serve conversion rate into opponent court.'}
                        {c.metric === 'Rally Effectiveness' && 'Sustained shot endurance during multi-exchange wool-ball volleys.'}
                        {c.metric === 'Attack Efficiency' && 'Decisive smash/drop point conversion rate at the net.'}
                        {c.metric === 'Defensive Performance' && 'Baseline retrieval and high clear capability under opposition attack.'}
                        {c.metric === 'Error Management' && 'Discipline in avoiding net faults, out-of-bounds, and unforced mistakes.'}
                        {c.metric === 'Match Consistency' && 'Statistical stability across high-pressure 29-point set conclusions.'}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#0D1424] font-bold">
                    <td className="py-3 px-4 text-white uppercase tracking-wider text-xs">
                      Aggregate Performance Score
                    </td>
                    <td colSpan="2" className="py-3 px-3 text-center text-gray-400 text-[11px]">
                      Sum of Weighted Contributions
                    </td>
                    <td className="py-3 px-3 text-center font-mono text-base text-amber-400 font-['Rajdhani']">
                      {evaluation.computed_score} / 100
                    </td>
                    <td className="py-3 px-4 text-emerald-400 text-xs">
                      {tier?.category}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
