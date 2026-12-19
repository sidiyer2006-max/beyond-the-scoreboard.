import React, { useState, useEffect } from 'react';
import { 
  Swords, 
  Calendar, 
  Trophy, 
  Shield, 
  Crosshair, 
  Zap, 
  GitCompare, 
  Activity,
  Flame,
  CheckCircle2,
  XCircle,
  BarChart2
} from 'lucide-react';
import { 
  BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, 
  PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend 
} from 'recharts';
import { fetchMatches, fetchMatchDetails, fetchMatchComparison } from '../services/api';

export default function MatchAnalytics({ selectedMatchId, onSelectPlayer }) {
  const [matches, setMatches] = useState([]);
  const [currentMatchId, setCurrentMatchId] = useState(selectedMatchId || 1);
  const [matchData, setMatchData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Player comparison within this match
  const [compareP1, setCompareP1] = useState(null);
  const [compareP2, setCompareP2] = useState(null);
  const [comparisonResult, setComparisonResult] = useState(null);
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    loadMatches();
  }, []);

  useEffect(() => {
    if (selectedMatchId) {
      setCurrentMatchId(selectedMatchId);
    }
  }, [selectedMatchId]);

  useEffect(() => {
    if (currentMatchId) {
      loadMatchDetails(currentMatchId);
    }
  }, [currentMatchId]);

  async function loadMatches() {
    try {
      const list = await fetchMatches();
      setMatches(list);
      if (list.length > 0 && !selectedMatchId) {
        setCurrentMatchId(list[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function loadMatchDetails(id) {
    try {
      setLoading(true);
      const data = await fetchMatchDetails(id);
      setMatchData(data);
      // Auto-set comparison candidates if available
      if (data.players_stats && data.players_stats.length >= 2) {
        setCompareP1(data.players_stats[0].player_id);
        setCompareP2(data.players_stats[1].player_id);
      } else {
        setCompareP1(null);
        setCompareP2(null);
        setComparisonResult(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleRunComparison() {
    if (!compareP1 || !compareP2 || compareP1 === compareP2) return;
    try {
      setComparing(true);
      const res = await fetchMatchComparison(currentMatchId, compareP1, compareP2);
      setComparisonResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setComparing(false);
    }
  }

  if (loading && !matchData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-3">
        <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-xs">Parsing Ball Badminton match telemetry...</p>
      </div>
    );
  }

  const match = matchData?.match;
  const players = matchData?.players_stats || [];

  return (
    <div className="space-y-8 pb-12">
      {/* 1. MATCH SELECTOR HEADER */}
      <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
            Select Recorded Match
          </label>
          <div className="relative">
            <select
              value={currentMatchId}
              onChange={(e) => setCurrentMatchId(parseInt(e.target.value))}
              className="bg-[#17223B] border border-[#233150] rounded-xl px-4 py-2.5 text-sm text-white font-medium focus:outline-hidden focus:border-sky-500 cursor-pointer w-full md:w-96"
            >
              {matches.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.match_code} • {m.team_a} vs {m.team_b} ({m.match_date})
                </option>
              ))}
            </select>
          </div>
        </div>

        {match && (
          <div className="flex items-center space-x-6 text-right">
            <div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider">Tournament</div>
              <div className="text-sm font-bold text-white truncate max-w-[280px]">{match.tournament}</div>
            </div>
            <div className="border-l border-[#233150] pl-6">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider">Official Sets</div>
              <div className="text-sm font-mono font-bold text-amber-400">{match.score_line}</div>
            </div>
          </div>
        )}
      </div>

      {match && (
        <>
          {/* 2. MATCH HIGHLIGHT CARD */}
          <div className="bg-linear-to-r from-[#111A2E] via-[#15223C] to-[#111A2E] border border-sky-500/20 rounded-2xl p-6 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Team A */}
              <div className="text-center md:text-left">
                <span className="text-xs text-sky-400 font-mono tracking-wider uppercase font-semibold">Team 1</span>
                <h3 className="text-2xl font-bold text-white mt-1">{match.team_a}</h3>
                {match.winner_team === match.team_a ? (
                  <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    <Trophy className="w-3.5 h-3.5" /> Match Winner
                  </span>
                ) : (
                  <span className="inline-block mt-2 text-xs text-gray-400">Runner-up</span>
                )}
              </div>

              {/* Scoreline Centerpiece */}
              <div className="text-center bg-[#0B0F19]/60 border border-[#233150] rounded-xl p-4">
                <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">29-Point Game Sets</span>
                <div className="text-2xl font-black text-amber-400 font-['Rajdhani'] tracking-widest mt-1">
                  {match.score_line}
                </div>
                <div className="text-[11px] text-gray-400 mt-1 flex items-center justify-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span>{match.match_date}</span>
                </div>
              </div>

              {/* Team B */}
              <div className="text-center md:text-right">
                <span className="text-xs text-amber-400 font-mono tracking-wider uppercase font-semibold">Team 2</span>
                <h3 className="text-2xl font-bold text-white mt-1">{match.team_b}</h3>
                {match.winner_team === match.team_b ? (
                  <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    <Trophy className="w-3.5 h-3.5" /> Match Winner
                  </span>
                ) : (
                  <span className="inline-block mt-2 text-xs text-gray-400">Runner-up</span>
                )}
              </div>
            </div>
          </div>

          {/* 3. 10+ MATCH-DERIVED METRICS TELEMETRY TABLE */}
          <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl overflow-hidden shadow-md">
            <div className="p-5 border-b border-[#1E293B] flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Activity className="w-5 h-5 text-sky-400" />
                  <span>Individual Player Match Telemetry</span>
                </h3>
                <p className="text-xs text-gray-400">10 comprehensive match-derived performance metrics</p>
              </div>
              <span className="text-xs font-mono text-gray-400">
                {players.length} Players Tracked
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0D1424] text-gray-400 uppercase tracking-wider text-[10px] border-b border-[#1E293B]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Player</th>
                    <th className="py-3 px-3 font-semibold">Club Team</th>
                    <th className="py-3 px-3 font-semibold text-center">Pts Scored</th>
                    <th className="py-3 px-3 font-semibold text-center">Serves (Ok / Err)</th>
                    <th className="py-3 px-3 font-semibold text-center">Returns</th>
                    <th className="py-3 px-3 font-semibold text-center">Unforced Err</th>
                    <th className="py-3 px-3 font-semibold text-center">Rally Win %</th>
                    <th className="py-3 px-3 font-semibold text-center">Attack Eff.</th>
                    <th className="py-3 px-3 font-semibold text-center">Defense Eff.</th>
                    <th className="py-3 px-3 font-semibold text-center">Consistency</th>
                    <th className="py-3 px-3 font-semibold text-center">Rating</th>
                    <th className="py-3 px-4 font-semibold text-center">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A2640] text-gray-200">
                  {players.map((p) => (
                    <tr key={p.id} className="hover:bg-[#16223B]/60 transition">
                      <td className="py-3 px-4 font-medium">
                        <div className="font-bold text-white text-xs">{p.player_name}</div>
                        <div className="text-[10px] text-gray-400">{p.position.split('(')[0]}</div>
                      </td>

                      <td className="py-3 px-3 text-gray-300">
                        {p.team}
                      </td>

                      <td className="py-3 px-3 text-center font-bold text-amber-400 font-mono text-sm">
                        {p.points_scored}
                      </td>

                      <td className="py-3 px-3 text-center font-mono">
                        <span className="text-emerald-400 font-semibold">{p.successful_serves}</span>
                        <span className="text-gray-500"> / </span>
                        <span className="text-red-400">{p.service_errors}</span>
                      </td>

                      <td className="py-3 px-3 text-center font-mono text-sky-400 font-medium">
                        {p.successful_returns}
                      </td>

                      <td className="py-3 px-3 text-center font-mono text-orange-400 font-medium">
                        {p.unforced_errors}
                      </td>

                      <td className="py-3 px-3 text-center font-medium">
                        {p.rally_success_rate}%
                      </td>

                      <td className="py-3 px-3 text-center font-semibold text-sky-300">
                        {p.attack_efficiency}%
                      </td>

                      <td className="py-3 px-3 text-center font-semibold text-indigo-300">
                        {p.defensive_effectiveness}%
                      </td>

                      <td className="py-3 px-3 text-center font-mono">
                        {p.consistency_score}%
                      </td>

                      <td className="py-3 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-md font-extrabold text-xs font-['Rajdhani'] text-amber-300 bg-amber-500/10 border border-amber-500/20">
                          {p.calculated_performance_score}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.match_outcome === 'Won' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {p.match_outcome === 'Won' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                          {p.match_outcome}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. SAME-MATCH HEAD-TO-HEAD COMPARISON TOOL */}
          <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#1E293B] mb-6 gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <GitCompare className="w-5 h-5 text-amber-400" />
                  <span>Same-Match Player Head-to-Head Comparison</span>
                </h3>
                <p className="text-xs text-gray-400">Contrast two opposing or teammate athletes within this specific fixture</p>
              </div>

              {/* Player Selectors */}
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={compareP1 || ''}
                  onChange={(e) => setCompareP1(parseInt(e.target.value))}
                  className="bg-[#17223B] border border-[#233150] rounded-xl px-3 py-1.5 text-xs text-white"
                >
                  {players.map((p) => (
                    <option key={p.player_id} value={p.player_id}>
                      {p.player_name} ({p.team})
                    </option>
                  ))}
                </select>

                <span className="text-xs font-bold text-gray-500">VS</span>

                <select
                  value={compareP2 || ''}
                  onChange={(e) => setCompareP2(parseInt(e.target.value))}
                  className="bg-[#17223B] border border-[#233150] rounded-xl px-3 py-1.5 text-xs text-white"
                >
                  {players.map((p) => (
                    <option key={p.player_id} value={p.player_id}>
                      {p.player_name} ({p.team})
                    </option>
                  ))}
                </select>

                <button
                  onClick={handleRunComparison}
                  disabled={comparing || !compareP1 || !compareP2 || compareP1 === compareP2}
                  className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition"
                >
                  {comparing ? 'Analyzing...' : 'Compare Telemetry'}
                </button>
              </div>
            </div>

            {/* Comparison Display */}
            {comparisonResult && comparisonResult.player1 && comparisonResult.player2 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                {/* Side-by-Side Stat Highlights */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Player 1 Card */}
                    <div className="p-4 rounded-xl bg-[#17223B] border border-sky-500/30">
                      <div className="text-xs text-sky-400 font-semibold">{comparisonResult.player1.player_club}</div>
                      <h4 className="text-base font-bold text-white mt-0.5">{comparisonResult.player1.player_name}</h4>
                      <div className="text-[11px] text-gray-400 mb-3">{comparisonResult.player1.position}</div>
                      <div className="text-2xl font-black text-amber-400 font-['Rajdhani']">
                        {comparisonResult.player1.calculated_performance_score} <span className="text-xs text-gray-400">Match Rating</span>
                      </div>
                    </div>

                    {/* Player 2 Card */}
                    <div className="p-4 rounded-xl bg-[#17223B] border border-amber-500/30">
                      <div className="text-xs text-amber-400 font-semibold">{comparisonResult.player2.player_club}</div>
                      <h4 className="text-base font-bold text-white mt-0.5">{comparisonResult.player2.player_name}</h4>
                      <div className="text-[11px] text-gray-400 mb-3">{comparisonResult.player2.position}</div>
                      <div className="text-2xl font-black text-amber-400 font-['Rajdhani']">
                        {comparisonResult.player2.calculated_performance_score} <span className="text-xs text-gray-400">Match Rating</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Delta Comparison Bar */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-gray-400 text-[11px]">
                      <span>Points Scored</span>
                      <span className="font-mono text-white">
                        {comparisonResult.player1.points_scored} vs {comparisonResult.player2.points_scored}
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden flex">
                      <div 
                        className="bg-sky-500 h-full"
                        style={{ width: `${(comparisonResult.player1.points_scored / (comparisonResult.player1.points_scored + comparisonResult.player2.points_scored || 1)) * 100}%` }}
                      />
                      <div 
                        className="bg-amber-500 h-full"
                        style={{ width: `${(comparisonResult.player2.points_scored / (comparisonResult.player1.points_scored + comparisonResult.player2.points_scored || 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Radar Comparison Chart */}
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={comparisonResult.radar_data}>
                      <PolarGrid stroke="#263554" />
                      <PolarAngleAxis dataKey="metric" stroke="#94A3B8" fontSize={10} />
                      <PolarRadiusAxis stroke="#475569" angle={30} domain={[0, 100]} fontSize={10} />
                      <Radar name={comparisonResult.player1.player_name} dataKey="p1" stroke="#0EA5E9" fill="#0EA5E9" fillOpacity={0.4} />
                      <Radar name={comparisonResult.player2.player_name} dataKey="p2" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400 text-xs italic">
                Select two distinct players and click "Compare Telemetry" to generate the multi-axis comparison.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
