import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Sparkles, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Sliders, 
  ArrowRight, 
  Info,
  Shield,
  Lightbulb,
  BarChart3,
  RotateCcw
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { fetchPlayers, runXGBoostPrediction, fetchModelInfo } from '../services/api';

const DEFAULT_FEATURES = {
  successful_serves: 18,
  service_errors: 2,
  successful_returns: 34,
  rally_success_rate: 76.5,
  attack_efficiency: 78.0,
  defensive_effectiveness: 81.0,
  unforced_errors: 3,
  recent_win_rate: 72.0,
  consistency_score: 83.5,
  avg_points_scored: 21.5
};

export default function AiPrediction() {
  const [players, setPlayers] = useState([]);
  const [selectedPlayerId, setSelectedPlayerId] = useState('');
  const [features, setFeatures] = useState(DEFAULT_FEATURES);
  const [predictionResult, setPredictionResult] = useState(null);
  const [modelInfo, setModelInfo] = useState(null);
  const [predicting, setPredicting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      const [playerList, mInfo] = await Promise.all([
        fetchPlayers(),
        fetchModelInfo()
      ]);
      setPlayers(playerList);
      setModelInfo(mInfo);
      
      // Auto run prediction on default features
      handlePredict(DEFAULT_FEATURES);
    } catch (err) {
      console.error(err);
    }
  }

  // Pre-fill features when a player is selected
  function handleSelectPlayer(pId) {
    setSelectedPlayerId(pId);
    if (!pId) return;

    const p = players.find(x => x.id === parseInt(pId));
    if (p) {
      const newFeats = {
        successful_serves: Math.round(p.overall_score * 0.22),
        service_errors: Math.max(0, Math.round(p.error_rate * 0.45)),
        successful_returns: Math.round(p.overall_score * 0.38),
        rally_success_rate: Math.min(96, Math.round(p.overall_score * 0.92 * 10) / 10),
        attack_efficiency: Math.min(97, Math.round((p.avg_points_scored / 26) * 100 * 10) / 10),
        defensive_effectiveness: Math.min(96, Math.round(p.overall_score * 0.94 * 10) / 10),
        unforced_errors: Math.max(1, Math.round(p.error_rate)),
        recent_win_rate: p.win_percentage,
        consistency_score: Math.min(96, Math.round(p.win_percentage * 0.92 + 12)),
        avg_points_scored: p.avg_points_scored
      };
      setFeatures(newFeats);
      handlePredict(newFeats, p.id);
    }
  }

  async function handlePredict(featsToPredict = features, pId = selectedPlayerId) {
    try {
      setPredicting(true);
      setError(null);
      const payload = {
        player_id: pId ? parseInt(pId) : null,
        ...featsToPredict
      };
      const res = await runXGBoostPrediction(payload);
      setPredictionResult(res);
    } catch (err) {
      console.error(err);
      setError('Prediction API error. Please ensure backend is active.');
    } finally {
      setPredicting(false);
    }
  }

  function handleReset() {
    setSelectedPlayerId('');
    setFeatures(DEFAULT_FEATURES);
    handlePredict(DEFAULT_FEATURES, null);
  }

  const getTierColor = (cat) => {
    switch (cat) {
      case 'Elite Performer': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'Advanced Performer': return 'text-sky-400 bg-sky-500/10 border-sky-500/30';
      case 'Intermediate Performer': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default: return 'text-red-400 bg-red-500/10 border-red-500/30';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. ACADEMIC & ML HEADER BANNER */}
      <div className="p-5 rounded-2xl bg-linear-to-r from-[#111A2E] via-[#16233F] to-[#121A2D] border border-sky-500/30 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400">
              <Cpu className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Extreme Gradient Boosting (XGBoost) Performance Regression Engine
            </h2>
          </div>
          <p className="text-xs text-gray-300 mt-1 max-w-3xl leading-relaxed">
            Evaluates non-linear telemetry interactions across 10 match features. Produces continuous expected performance scores (0-100), calibrated confidence bounds, and local feature attribution.
          </p>
        </div>

        {modelInfo && (
          <div className="flex items-center space-x-3 shrink-0 bg-[#0B0F19]/80 border border-[#233150] rounded-xl px-4 py-2.5">
            <div className="text-center pr-3 border-r border-[#233150]">
              <div className="text-[10px] text-gray-400 uppercase font-semibold">Test R²</div>
              <div className="text-base font-bold text-emerald-400 font-mono">
                {modelInfo.evaluation_metrics.r2_score}
              </div>
            </div>
            <div className="text-center pr-3 border-r border-[#233150]">
              <div className="text-[10px] text-gray-400 uppercase font-semibold">MAE</div>
              <div className="text-base font-bold text-sky-400 font-mono">
                {modelInfo.evaluation_metrics.mae}
              </div>
            </div>
            <div className="text-center">
              <div className="text-[10px] text-gray-400 uppercase font-semibold">RMSE</div>
              <div className="text-base font-bold text-amber-400 font-mono">
                {modelInfo.evaluation_metrics.rmse}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. FORM & PREDICTION RESULTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* INPUT FORM (7 Cols) */}
        <div className="lg:col-span-7 bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#1E293B] gap-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-sky-400" />
                <span>Match Telemetry Feature Parameters</span>
              </h3>
              <p className="text-xs text-gray-400">Pre-fill from registered player or dynamically adjust sliders</p>
            </div>

            <div className="flex items-center space-x-2">
              <select
                value={selectedPlayerId}
                onChange={(e) => handleSelectPlayer(e.target.value)}
                className="bg-[#17223B] border border-[#233150] rounded-xl px-3 py-1.5 text-xs text-white"
              >
                <option value="">-- Pre-fill from Player --</option>
                {players.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.player_code})</option>
                ))}
              </select>
              <button 
                onClick={handleReset}
                className="p-1.5 rounded-lg bg-[#17223B] hover:bg-[#1F2D4F] text-gray-400 hover:text-white transition"
                title="Reset to defaults"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Feature Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* 1. Successful Serves */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Successful Serves</span>
                <span className="font-mono text-sky-400 font-bold text-sm">{features.successful_serves}</span>
              </div>
              <input
                type="range"
                min="2"
                max="30"
                value={features.successful_serves}
                onChange={(e) => setFeatures({ ...features, successful_serves: parseInt(e.target.value) })}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>Min: 2</span>
                <span>Target: 18+</span>
                <span>Max: 30</span>
              </div>
            </div>

            {/* 2. Service Errors */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Service Errors / Faults</span>
                <span className="font-mono text-red-400 font-bold text-sm">{features.service_errors}</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={features.service_errors}
                onChange={(e) => setFeatures({ ...features, service_errors: parseInt(e.target.value) })}
                className="w-full accent-red-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>Min: 0</span>
                <span>Safe: &lt; 2</span>
                <span>Max: 10</span>
              </div>
            </div>

            {/* 3. Successful Returns */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Successful Returns</span>
                <span className="font-mono text-sky-400 font-bold text-sm">{features.successful_returns}</span>
              </div>
              <input
                type="range"
                min="8"
                max="50"
                value={features.successful_returns}
                onChange={(e) => setFeatures({ ...features, successful_returns: parseInt(e.target.value) })}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>Min: 8</span>
                <span>Avg: 32</span>
                <span>Max: 50</span>
              </div>
            </div>

            {/* 4. Unforced Errors */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Unforced Errors</span>
                <span className="font-mono text-orange-400 font-bold text-sm">{features.unforced_errors}</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                value={features.unforced_errors}
                onChange={(e) => setFeatures({ ...features, unforced_errors: parseInt(e.target.value) })}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>Min: 0</span>
                <span>Optimal: &lt; 3</span>
                <span>Max: 15</span>
              </div>
            </div>

            {/* 5. Rally Success Rate */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Rally Success Rate</span>
                <span className="font-mono text-emerald-400 font-bold text-sm">{features.rally_success_rate}%</span>
              </div>
              <input
                type="range"
                min="35"
                max="98"
                step="0.5"
                value={features.rally_success_rate}
                onChange={(e) => setFeatures({ ...features, rally_success_rate: parseFloat(e.target.value) })}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>35%</span>
                <span>Benchmark: 75%</span>
                <span>98%</span>
              </div>
            </div>

            {/* 6. Attack Efficiency */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Attack Efficiency</span>
                <span className="font-mono text-amber-400 font-bold text-sm">{features.attack_efficiency}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="98"
                step="0.5"
                value={features.attack_efficiency}
                onChange={(e) => setFeatures({ ...features, attack_efficiency: parseFloat(e.target.value) })}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>30%</span>
                <span>Benchmark: 78%</span>
                <span>98%</span>
              </div>
            </div>

            {/* 7. Defensive Effectiveness */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Defensive Effectiveness</span>
                <span className="font-mono text-indigo-400 font-bold text-sm">{features.defensive_effectiveness}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="98"
                step="0.5"
                value={features.defensive_effectiveness}
                onChange={(e) => setFeatures({ ...features, defensive_effectiveness: parseFloat(e.target.value) })}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>30%</span>
                <span>Benchmark: 80%</span>
                <span>98%</span>
              </div>
            </div>

            {/* 8. Recent Win Rate */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Recent Win Rate</span>
                <span className="font-mono text-sky-400 font-bold text-sm">{features.recent_win_rate}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="98"
                step="1"
                value={features.recent_win_rate}
                onChange={(e) => setFeatures({ ...features, recent_win_rate: parseFloat(e.target.value) })}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>10%</span>
                <span>Avg: 65%</span>
                <span>98%</span>
              </div>
            </div>

            {/* 9. Performance Consistency */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Performance Consistency</span>
                <span className="font-mono text-purple-400 font-bold text-sm">{features.consistency_score}%</span>
              </div>
              <input
                type="range"
                min="35"
                max="98"
                step="0.5"
                value={features.consistency_score}
                onChange={(e) => setFeatures({ ...features, consistency_score: parseFloat(e.target.value) })}
                className="w-full accent-purple-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>35%</span>
                <span>Target: 82%</span>
                <span>98%</span>
              </div>
            </div>

            {/* 10. Avg Points Scored */}
            <div className="p-3 bg-[#17223B] rounded-xl border border-[#233150] space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-300">Avg Points Scored (per 29-pt set)</span>
                <span className="font-mono text-amber-400 font-bold text-sm">{features.avg_points_scored}</span>
              </div>
              <input
                type="range"
                min="6"
                max="29"
                step="0.5"
                value={features.avg_points_scored}
                onChange={(e) => setFeatures({ ...features, avg_points_scored: parseFloat(e.target.value) })}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>6.0</span>
                <span>Par: 20.0</span>
                <span>29.0</span>
              </div>
            </div>
          </div>

          {/* Action Trigger Button */}
          <button
            onClick={() => handlePredict(features, selectedPlayerId)}
            disabled={predicting}
            className="w-full py-3.5 bg-linear-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg shadow-sky-500/20 flex items-center justify-center space-x-2 transition cursor-pointer"
          >
            {predicting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Running XGBoost Inference Pipeline...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Predict Player Performance with XGBoost</span>
              </>
            )}
          </button>
        </div>

        {/* PREDICTION RESULTS & EXPLAINABILITY (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {predictionResult ? (
            <>
              {/* Predicted Score Card */}
              <div className="bg-linear-to-br from-[#121A2D] via-[#16213A] to-[#121A2D] border border-sky-500/40 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider">
                      Predicted Expected Performance
                    </span>
                    <div className="flex items-baseline space-x-2 mt-1">
                      <span className="text-6xl font-black text-amber-400 font-['Rajdhani']">
                        {predictionResult.predicted_score}
                      </span>
                      <span className="text-sm text-gray-400 font-semibold">/ 100</span>
                    </div>
                  </div>
                  
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${getTierColor(predictionResult.classification.category)}`}>
                    {predictionResult.classification.category}
                  </span>
                </div>

                {/* Calibrated Confidence Bounds */}
                <div className="mt-4 p-3 bg-[#0D1424]/80 rounded-xl border border-[#233150] space-y-1 text-xs">
                  <div className="flex justify-between items-center text-gray-300">
                    <span className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Calibrated 95% Confidence Interval:</span>
                    </span>
                    <span className="font-mono text-emerald-400 font-bold">
                      [{predictionResult.confidence_interval.lower_bound} – {predictionResult.confidence_interval.upper_bound}]
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400 flex justify-between">
                    <span>Model Root Mean Squared Error (RMSE):</span>
                    <span className="font-mono text-gray-300">±{predictionResult.confidence_interval.model_rmse} pts</span>
                  </div>
                </div>

                <p className="text-xs text-gray-300 mt-3 leading-relaxed">
                  {predictionResult.classification.description}
                </p>
              </div>

              {/* Influential Features (Local Attribution) */}
              <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-sky-400" />
                      <span>Top Influential Features</span>
                    </h4>
                    <p className="text-[11px] text-gray-400">Directional feature impact on this prediction</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-sm bg-[#17223B] text-gray-300">
                    Attribution
                  </span>
                </div>

                <div className="space-y-2.5">
                  {predictionResult.top_features.map((f, i) => (
                    <div key={i} className="text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-gray-300 font-medium">{f.display_name}</span>
                        <span className={`font-mono font-bold ${f.impact >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {f.impact >= 0 ? `+${f.impact}` : f.impact} pts
                        </span>
                      </div>
                      <div className="w-full bg-[#1A2640] h-1.5 rounded-full overflow-hidden flex">
                        <div 
                          className={`h-full ${f.impact >= 0 ? 'bg-emerald-500' : 'bg-red-500'}`}
                          style={{ width: `${Math.min(100, Math.abs(f.impact) * 8)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personalized Coaching Recommendations */}
              <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Personalized Coaching Suggestions</span>
                </h4>
                <p className="text-[11px] text-gray-400">Automated tactical adjustments targeting weak telemetry areas</p>

                <div className="space-y-2.5 mt-2">
                  {predictionResult.recommendations.map((rec, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#17223B] border border-[#233150] space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{rec.area}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          rec.type === 'High Priority' ? 'bg-red-500/20 text-red-400' :
                          rec.type === 'Medium Priority' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {rec.type}
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400">{rec.observation}</div>
                      <div className="text-xs text-sky-300 font-medium pt-1">
                        👉 {rec.action}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 text-center bg-[#121A2D] border border-[#1E293B] rounded-2xl text-gray-400 text-xs">
              Adjust parameters on the left and click "Predict Player Performance" to generate XGBoost results.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
