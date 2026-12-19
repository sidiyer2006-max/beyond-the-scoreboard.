import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  Trophy, 
  AlertCircle,
  X,
  Check,
  ChevronDown
} from 'lucide-react';
import { fetchPlayers, createPlayer, updatePlayer, deletePlayer, fetchPlayer } from '../services/api';

const POSITIONS = [
  'All',
  'Right Wing (Net / Attacker)',
  'Left Wing (Net / Attacker)',
  'Center (Pivot / Playmaker)',
  'Right Base (Deep Defense)',
  'Left Base (Deep Defense)'
];

const CATEGORIES = [
  'All',
  'Elite Performer',
  'Advanced Performer',
  'Intermediate Performer',
  'Developing Performer'
];

export default function PlayerManagement({ onSelectPlayer, initialSelectedId }) {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [profilePlayer, setProfilePlayer] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    age: 24,
    position: 'Right Wing (Net / Attacker)',
    team: 'Bangalore Blasters',
    matches_played: 20,
    matches_won: 14,
    win_percentage: 70.0,
    avg_points_scored: 18.5,
    error_rate: 4.8,
    overall_score: 75.0,
    performance_category: 'Advanced Performer'
  });

  useEffect(() => {
    loadPlayers();
  }, [search, selectedPosition, selectedCategory]);

  useEffect(() => {
    if (initialSelectedId) {
      handleViewProfile(initialSelectedId);
    }
  }, [initialSelectedId]);

  async function loadPlayers() {
    try {
      setLoading(true);
      const data = await fetchPlayers({
        search,
        position: selectedPosition,
        category: selectedCategory
      });
      setPlayers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleViewProfile(playerId) {
    try {
      const data = await fetchPlayer(playerId);
      setProfilePlayer(data);
      setIsProfileModalOpen(true);
    } catch (err) {
      console.error(err);
    }
  }

  function handleOpenEdit(player) {
    setEditingPlayer(player);
    setFormData({
      name: player.name,
      age: player.age,
      position: player.position,
      team: player.team,
      matches_played: player.matches_played,
      matches_won: player.matches_won,
      win_percentage: player.win_percentage,
      avg_points_scored: player.avg_points_scored,
      error_rate: player.error_rate,
      overall_score: player.overall_score,
      performance_category: player.performance_category
    });
    setIsEditModalOpen(true);
  }

  async function handleSaveNew(e) {
    e.preventDefault();
    try {
      await createPlayer(formData);
      setIsAddModalOpen(false);
      loadPlayers();
    } catch (err) {
      alert('Error saving player');
    }
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    try {
      await updatePlayer(editingPlayer.id, formData);
      setIsEditModalOpen(false);
      loadPlayers();
    } catch (err) {
      alert('Error updating player');
    }
  }

  async function handleDelete(playerId, name) {
    if (window.confirm(`Are you sure you want to delete player ${name}?`)) {
      try {
        await deletePlayer(playerId);
        loadPlayers();
      } catch (err) {
        alert('Failed to delete player');
      }
    }
  }

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'Elite Performer':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Advanced Performer':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'Intermediate Performer':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Developing Performer':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-800 text-gray-300 border-gray-700';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search player by name, code or team..."
            className="w-full pl-10 pr-4 py-2 bg-[#121A2D] border border-[#1E293B] rounded-xl text-sm text-gray-100 placeholder-gray-500 focus:outline-hidden focus:border-sky-500 transition"
          />
        </div>

        {/* Filters and Add Player Button */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Position Filter */}
          <div className="relative">
            <select
              value={selectedPosition}
              onChange={(e) => setSelectedPosition(e.target.value)}
              className="bg-[#121A2D] border border-[#1E293B] rounded-xl px-3 py-2 text-xs text-gray-200 focus:outline-hidden focus:border-sky-500 cursor-pointer appearance-none pr-8"
            >
              {POSITIONS.map(pos => (
                <option key={pos} value={pos}>{pos === 'All' ? 'All Positions' : pos}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#121A2D] border border-[#1E293B] rounded-xl px-3 py-2 text-xs text-gray-200 focus:outline-hidden focus:border-sky-500 cursor-pointer appearance-none pr-8"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Add Player Button */}
          <button
            onClick={() => {
              setFormData({
                name: '',
                age: 23,
                position: 'Right Wing (Net / Attacker)',
                team: 'Bangalore Blasters',
                matches_played: 15,
                matches_won: 10,
                win_percentage: 66.7,
                avg_points_scored: 19.2,
                error_rate: 5.0,
                overall_score: 72.0,
                performance_category: 'Advanced Performer'
              });
              setIsAddModalOpen(true);
            }}
            className="flex items-center space-x-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold shadow-md transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Player</span>
          </button>
        </div>
      </div>

      {/* Players Table */}
      <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0D1424] text-gray-400 uppercase tracking-wider text-[10px] border-b border-[#1E293B]">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Rank & ID</th>
                <th className="py-3.5 px-4 font-semibold">Player</th>
                <th className="py-3.5 px-3 font-semibold">Position</th>
                <th className="py-3.5 px-3 font-semibold text-center">Matches</th>
                <th className="py-3.5 px-3 font-semibold text-center">Win %</th>
                <th className="py-3.5 px-3 font-semibold text-center">Avg Pts</th>
                <th className="py-3.5 px-3 font-semibold text-center">Error Rate</th>
                <th className="py-3.5 px-3 font-semibold text-center">Overall Score</th>
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A2640] text-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="10" className="py-12 text-center text-gray-400">
                    Loading player registry...
                  </td>
                </tr>
              ) : players.length === 0 ? (
                <tr>
                  <td colSpan="10" className="py-12 text-center text-gray-400">
                    No players found matching current filters.
                  </td>
                </tr>
              ) : (
                players.map((p) => (
                  <tr key={p.id} className="hover:bg-[#16223B]/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <span className={`
                          w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold font-['Rajdhani']
                          ${p.rank === 1 ? 'bg-amber-500 text-black' :
                            p.rank === 2 ? 'bg-slate-300 text-black' :
                            p.rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-gray-300'}
                        `}>
                          {p.rank}
                        </span>
                        <span className="font-mono text-gray-400 text-[11px]">{p.player_code}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-medium">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-linear-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                          {p.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-bold text-white text-xs">{p.name}</div>
                          <div className="text-[10px] text-gray-400">{p.team} • {p.age} yrs</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3 text-gray-300">
                      <span className="truncate block max-w-[150px]" title={p.position}>
                        {p.position.split('(')[0]}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span className="font-semibold">{p.matches_won}</span>
                      <span className="text-gray-400 text-[11px]">/{p.matches_played}</span>
                    </td>

                    <td className="py-3 px-3 text-center font-semibold text-sky-400">
                      {p.win_percentage}%
                    </td>

                    <td className="py-3 px-3 text-center font-mono font-medium">
                      {p.avg_points_scored}
                    </td>

                    <td className="py-3 px-3 text-center font-mono text-amber-400">
                      {p.error_rate}
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span className="px-2 py-0.5 rounded-md font-extrabold text-sm font-['Rajdhani'] text-amber-400 bg-amber-500/10 border border-amber-500/20">
                        {p.overall_score}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getCategoryBadgeClass(p.performance_category)}`}>
                        {p.performance_category}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => handleViewProfile(p.id)}
                          className="p-1.5 rounded-lg bg-[#1D2B4A] hover:bg-sky-600/30 text-sky-400 hover:text-sky-300 transition"
                          title="View Profile & Telemetry"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 rounded-lg bg-[#1D2B4A] hover:bg-amber-600/30 text-amber-400 hover:text-amber-300 transition"
                          title="Edit Details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="p-1.5 rounded-lg bg-[#1D2B4A] hover:bg-red-600/30 text-red-400 hover:text-red-300 transition"
                          title="Delete Player"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL: ADD / EDIT PLAYER */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#121A2D] border border-[#233150] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-[#1E293B] flex items-center justify-between">
              <h3 className="font-bold text-white text-base">
                {isAddModalOpen ? 'Add New Ball Badminton Player' : `Edit ${editingPlayer?.name}`}
              </h3>
              <button 
                onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={isAddModalOpen ? handleSaveNew : handleSaveEdit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Player Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#17223B] border border-[#233150] rounded-lg text-sm text-white focus:outline-hidden focus:border-sky-500"
                    placeholder="e.g. Ramesh Kumar"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Age</label>
                  <input
                    type="number"
                    required
                    min="16"
                    max="45"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 20 })}
                    className="w-full px-3 py-2 bg-[#17223B] border border-[#233150] rounded-lg text-sm text-white focus:outline-hidden focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Playing Position</label>
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-3 py-2 bg-[#17223B] border border-[#233150] rounded-lg text-xs text-white focus:outline-hidden focus:border-sky-500"
                  >
                    {POSITIONS.filter(p => p !== 'All').map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1">Club / State Team</label>
                  <input
                    type="text"
                    required
                    value={formData.team}
                    onChange={(e) => setFormData({ ...formData, team: e.target.value })}
                    className="w-full px-3 py-2 bg-[#17223B] border border-[#233150] rounded-lg text-sm text-white focus:outline-hidden focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-300 mb-1">Matches Played</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.matches_played}
                    onChange={(e) => setFormData({ ...formData, matches_played: parseInt(e.target.value) || 1 })}
                    className="w-full px-2.5 py-1.5 bg-[#17223B] border border-[#233150] rounded-lg text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-300 mb-1">Matches Won</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.matches_won}
                    onChange={(e) => setFormData({ ...formData, matches_won: parseInt(e.target.value) || 0 })}
                    className="w-full px-2.5 py-1.5 bg-[#17223B] border border-[#233150] rounded-lg text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-300 mb-1">Win %</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={formData.win_percentage}
                    onChange={(e) => setFormData({ ...formData, win_percentage: parseFloat(e.target.value) || 0 })}
                    className="w-full px-2.5 py-1.5 bg-[#17223B] border border-[#233150] rounded-lg text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-300 mb-1">Avg Points</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="29"
                    value={formData.avg_points_scored}
                    onChange={(e) => setFormData({ ...formData, avg_points_scored: parseFloat(e.target.value) || 0 })}
                    className="w-full px-2.5 py-1.5 bg-[#17223B] border border-[#233150] rounded-lg text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-300 mb-1">Error Rate (Err/Set)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={formData.error_rate}
                    onChange={(e) => setFormData({ ...formData, error_rate: parseFloat(e.target.value) || 0 })}
                    className="w-full px-2.5 py-1.5 bg-[#17223B] border border-[#233150] rounded-lg text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-300 mb-1">Overall Rating (0-100)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="30"
                    max="100"
                    value={formData.overall_score}
                    onChange={(e) => setFormData({ ...formData, overall_score: parseFloat(e.target.value) || 50 })}
                    className="w-full px-2.5 py-1.5 bg-[#17223B] border border-[#233150] rounded-lg text-xs text-white font-bold text-amber-400"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#1E293B] flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-semibold shadow-md"
                >
                  Save Player Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PLAYER PROFILE QUICK VIEW */}
      {isProfileModalOpen && profilePlayer && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#121A2D] border border-[#233150] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="p-6 bg-linear-to-r from-[#17223B] to-[#1E2B47] border-b border-[#233150] flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-linear-to-tr from-sky-500 to-amber-500 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                  {profilePlayer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xl font-bold text-white">{profilePlayer.name}</h3>
                    <span className="font-mono text-xs text-sky-400">{profilePlayer.player_code}</span>
                  </div>
                  <p className="text-xs text-gray-300 mt-0.5">{profilePlayer.position} • {profilePlayer.team}</p>
                  <span className={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getCategoryBadgeClass(profilePlayer.performance_category)}`}>
                    {profilePlayer.performance_category}
                  </span>
                </div>
              </div>
              <button onClick={() => setIsProfileModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Metrics */}
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150]">
                  <div className="text-[10px] text-gray-400 uppercase">Performance Score</div>
                  <div className="text-2xl font-bold text-amber-400 font-['Rajdhani'] mt-0.5">
                    {profilePlayer.overall_score}
                  </div>
                </div>
                <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150]">
                  <div className="text-[10px] text-gray-400 uppercase">Win Rate</div>
                  <div className="text-2xl font-bold text-sky-400 font-['Rajdhani'] mt-0.5">
                    {profilePlayer.win_percentage}%
                  </div>
                </div>
                <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150]">
                  <div className="text-[10px] text-gray-400 uppercase">Avg Points</div>
                  <div className="text-2xl font-bold text-emerald-400 font-['Rajdhani'] mt-0.5">
                    {profilePlayer.avg_points_scored}
                  </div>
                </div>
                <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150]">
                  <div className="text-[10px] text-gray-400 uppercase">Error Rate</div>
                  <div className="text-2xl font-bold text-red-400 font-['Rajdhani'] mt-0.5">
                    {profilePlayer.error_rate}
                  </div>
                </div>
              </div>

              {/* Match History */}
              <div>
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Recorded Match Telemetry ({profilePlayer.match_history?.length || 0} Matches)
                </h4>
                {profilePlayer.match_history?.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {profilePlayer.match_history.map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-[#162138] border border-[#22314F] flex items-center justify-between text-xs">
                        <div>
                          <div className="font-semibold text-white">{m.tournament}</div>
                          <div className="text-[10px] text-gray-400">{m.match_code} • {m.match_date}</div>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-0.5 rounded-sm text-[10px] font-bold ${m.match_outcome === 'Won' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                            {m.match_outcome}
                          </span>
                          <div className="text-[10px] text-gray-400 mt-0.5">Pts: {m.points_scored} | Rating: {m.calculated_performance_score}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 italic">No individual match telemetry recorded yet.</p>
                )}
              </div>
            </div>

            <div className="p-4 bg-[#0D1424] border-t border-[#1E293B] flex justify-end">
              <button 
                onClick={() => setIsProfileModalOpen(false)}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
