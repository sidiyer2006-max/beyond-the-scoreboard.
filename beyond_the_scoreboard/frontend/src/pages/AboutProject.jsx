import React from 'react';
import { 
  Info, 
  Flame, 
  Target, 
  Cpu, 
  Layers, 
  Database, 
  ShieldAlert, 
  CheckCircle,
  ExternalLink,
  BookOpen
} from 'lucide-react';

export default function AboutProject() {
  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* 1. PROJECT TITLE HERO */}
      <div className="bg-linear-to-r from-[#121A2D] via-[#16233F] to-[#121A2D] border border-sky-500/30 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center space-x-3 text-amber-400 mb-2">
          <Flame className="w-6 h-6" />
          <span className="text-xs font-bold tracking-widest uppercase">Academic Engineering Prototype</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-['Rajdhani'] tracking-tight leading-tight">
          BEYOND THE SCOREBOARD
        </h1>
        <h2 className="text-base sm:text-lg font-semibold text-sky-400 mt-1">
          Intelligent Performance Evaluation and Predictive Modeling of Ball Badminton Players Using Match Analytics and XGBoost
        </h2>
        <p className="text-xs text-gray-300 mt-3 max-w-3xl leading-relaxed italic">
          "Transforming Match Data into Performance Intelligence."
        </p>
      </div>

      {/* 2. PROBLEM STATEMENT & OBJECTIVES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Problem Statement */}
        <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-3">
          <div className="flex items-center space-x-2 text-red-400">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="font-bold text-base text-white">The Problem</h3>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            Traditional talent scouting, squad selection, and performance appraisals in Ball Badminton rely primarily on subjective human observations, rudimentary win-loss counts, and aggregate scorelines.
          </p>
          <p className="text-xs text-gray-300 leading-relaxed">
            Such methodologies fail to capture high-pressure deuce resilience, rally shot tolerance, court-positioning efficiency, and error control during critical 29-point games, leading to sub-optimal lineup selection and unstructured coaching regimens.
          </p>
        </div>

        {/* Project Objectives */}
        <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-3">
          <div className="flex items-center space-x-2 text-emerald-400">
            <Target className="w-5 h-5" />
            <h3 className="font-bold text-base text-white">Core Objectives</h3>
          </div>
          <ul className="space-y-2 text-xs text-gray-300">
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span>Capture and analyze 10+ granular match-derived telemetry indicators.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span>Isolate high-impact performance drivers using feature importance.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span>Train and deploy a genuine XGBoost regressor with calibrated confidence intervals.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span>Enable multivariate head-to-head player comparisons and automated tactical advice.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 3. BALL BADMINTON DOMAIN CONTEXT */}
      <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-4">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <span>Ball Badminton: Sport Domain & Tactical Dynamics</span>
        </h3>
        <p className="text-xs text-gray-300 leading-relaxed">
          Ball Badminton is an indigenous racquet sport originating in Tanjore, Tamil Nadu, India. It possesses distinct characteristics that distinguish its analytical profile from standard badminton or tennis:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
            <div className="text-amber-400 font-bold mb-1">5-a-Side Team Format</div>
            <div className="text-gray-300 text-[11px] leading-relaxed">
              Teams field Right Wing, Left Wing (Net Attackers), Center (Pivot Playmaker), Right Base, and Left Base (Deep Court Defenders).
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
            <div className="text-amber-400 font-bold mb-1">29-Point Scoring System</div>
            <div className="text-gray-300 text-[11px] leading-relaxed">
              Matches are contested over best-of-3 sets of 29 points each. Sets feature intense deuces requiring high late-game composure.
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
            <div className="text-amber-400 font-bold mb-1">Yellow Wool Ball</div>
            <div className="text-gray-300 text-[11px] leading-relaxed">
              A 27–30g yellow wool ball with unique aerodynamic drag that rewards rapid wrist snaps and deep lofted baseline retrievals.
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#17223B] border border-[#233150]">
            <div className="text-amber-400 font-bold mb-1">12m x 24m Court</div>
            <div className="text-gray-300 text-[11px] leading-relaxed">
              Divided by a 1.83m high net, necessitating strict defensive boundary positioning and high service precision.
            </div>
          </div>
        </div>
      </div>

      {/* 4. TECHNOLOGY STACK */}
      <div className="bg-[#121A2D] border border-[#1E293B] rounded-2xl p-6 shadow-md space-y-4">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-sky-400" />
          <span>Technology Stack Architecture</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#17223B] border border-[#233150] space-y-1.5">
            <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">Frontend</div>
            <div className="text-white font-semibold">React.js & Tailwind CSS</div>
            <p className="text-[11px] text-gray-400">
              Modern dark UI with responsive sidebar, interactive modals, and real-time state management.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#17223B] border border-[#233150] space-y-1.5">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Visualizations</div>
            <div className="text-white font-semibold">Recharts Library</div>
            <p className="text-[11px] text-gray-400">
              Multi-axis Radar charts, chronological trend lines, distribution histograms, and interactive donuts.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#17223B] border border-[#233150] space-y-1.5">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Backend API</div>
            <div className="text-white font-semibold">FastAPI & Python 3.13</div>
            <p className="text-[11px] text-gray-400">
              High-throughput async REST endpoints with strict Pydantic schema validation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#17223B] border border-[#233150] space-y-1.5">
            <div className="text-xs font-bold text-purple-400 uppercase tracking-wider">Machine Learning</div>
            <div className="text-white font-semibold">XGBoost & Scikit-learn</div>
            <p className="text-[11px] text-gray-400">
              140-tree gradient boosted regressor with calibrated confidence intervals and feature importance.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#17223B] border border-[#233150] space-y-1.5">
            <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Data Processing</div>
            <div className="text-white font-semibold">Pandas & NumPy</div>
            <p className="text-[11px] text-gray-400">
              Vectorized telemetry normalization, correlation synthesis, and synthetic dataset generation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#17223B] border border-[#233150] space-y-1.5">
            <div className="text-xs font-bold text-teal-400 uppercase tracking-wider">Persistence</div>
            <div className="text-white font-semibold">SQLite Database</div>
            <p className="text-[11px] text-gray-400">
              Relational player rosters, match telemetry records, and tournament history storage.
            </p>
          </div>
        </div>
      </div>

      {/* 5. ACADEMIC PROTOCOL & DISCLAIMER */}
      <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#233150] space-y-2 text-xs text-gray-400">
        <div className="font-bold text-white flex items-center gap-1.5">
          <Info className="w-4 h-4 text-sky-400" />
          <span>Academic Project Review & Viva Notice</span>
        </div>
        <p className="leading-relaxed">
          This system is an academic research and engineering prototype. All player statistics and telemetry points are generated using realistic, domain-grounded simulation algorithms reflecting authentic Ball Badminton game mechanics. Predicted metrics are computed using a genuine trained XGBoost model and are clearly demarcated from real-world competitive athlete records.
        </p>
      </div>
    </div>
  );
}
