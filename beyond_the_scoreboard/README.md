# BEYOND THE SCOREBOARD
## Intelligent Performance Evaluation and Predictive Modeling of Ball Badminton Players Using Match Analytics and XGBoost

> **Tagline:** *"Transforming Match Data into Performance Intelligence."*

---

## 🏸 Project Overview

**Beyond the Scoreboard** is a sports analytics platform and predictive modeling system designed specifically for **Ball Badminton**—an indigenous 5-a-side racquet sport of India played with a 28-gram yellow wool ball in 29-point sets.

Traditional player scouting and performance evaluations in Ball Badminton historically rely on subjective coach impressions and raw win-loss tallies. This project introduces a systematic, multi-dimensional framework that extracts **10+ match-derived telemetry indicators** and trains an **Extreme Gradient Boosting (XGBoost)** regressor to objectively evaluate player skill, project future match performance, and generate actionable, position-specific coaching recommendations.

---

## 🚀 Key Modules & Capabilities

1. **Dashboard Overview**
   - High-level metric telemetry: Total Players Analyzed, Matches Recorded, Average Performance Index, Tournament MVP, and Simulated XGBoost $R^2$ Accuracy.
   - Five interactive visualizations using Recharts:
     - Player Performance Score Distribution (Histogram)
     - Match Performance Trends (Winning vs Opponent ratings over time)
     - 6-Axis Player Skill Radar Benchmark (Top Performer vs Tournament Average)
     - Win/Loss Outcome Donut Chart
     - Performance Tier Classification Breakdown
   - Top Ranked Players leaderboard with live drill-down.

2. **Player Management**
   - Complete roster of 18 realistic Ball Badminton athletes across all 5 tactical positions:
     - Right Wing (Net / Attacker)
     - Left Wing (Net / Attacker)
     - Center (Pivot / Playmaker)
     - Right Base (Deep Defense / Server)
     - Left Base (Deep Defense / Retriever)
   - Real-time search by player name, ID code, or team.
   - Dynamic filters by Position and Performance Category.
   - Full CRUD support: Add new players, Edit profiles, Delete records, and View detailed telemetry modals with match histories.

3. **Match Analytics**
   - Interactive match scorecard for tournament fixtures with authentic 29-point set scorelines (e.g., `29-26, 27-29, 29-24`).
   - 10+ match telemetry metrics: Points Scored, Successful Serves, Service Errors, Successful Returns, Unforced Errors, Rally Success %, Attack Efficiency %, Defensive Effectiveness %, Consistency Score, and Outcome.
   - Same-Match Head-to-Head Comparison: Select any two players from that match to contrast their performance radar and delta stats.

4. **Player Performance Evaluation**
   - Multi-metric individual player evaluation with transparent scoring formula:
     $$\text{Overall Score} = 0.15 \times \text{Serving} + 0.20 \times \text{Rally} + 0.20 \times \text{Attack} + 0.18 \times \text{Defense} + 0.15 \times \text{ErrorMgmt} + 0.12 \times \text{Consistency}$$
   - Displays exact weighted score contributions explaining *why* the athlete received their score.
   - Four Prototype Classification Tiers:
     - **Elite Performer** ($\ge 85$ pts)
     - **Advanced Performer** ($70 - 84.9$ pts)
     - **Intermediate Performer** ($55 - 69.9$ pts)
     - **Developing Performer** ($< 55$ pts)

5. **AI Performance Prediction (XGBoost)** — *Core Feature*
   - Interactive feature inputs for 10 match telemetry parameters.
   - Pre-fill button to load real profile data from any registered player.
   - Real XGBoost regression model execution via the FastAPI backend (`/api/predict`).
   - Predicted performance score with classification tier.
   - Calibrated 95% Confidence Interval ($[y - 1.96 \cdot \text{RMSE}, y + 1.96 \cdot \text{RMSE}]$).
   - Top influential features showing directional positive or negative attribution.
   - Personalized coaching recommendations addressing the player's weakest metrics.
   - Live display of model evaluation metrics ($R^2$, MAE, RMSE) from the test split.

6. **Player Comparison**
   - Select any two players across clubs.
   - Side-by-side profile cards with avatars and key lifetime metrics.
   - Superimposed multi-axis radar chart and comparative horizontal bar chart.
   - Automated NLP-style tactical synthesis (e.g., *"Player A demonstrates stronger serving efficiency, while Player B has better rally consistency"*).

7. **Performance Insights & Coach's Playbook**
   - Statistical pattern mining: Serving Accuracy Masters ($>90\%$), Unforced Error Alerts, and Defensive Anchors.
   - Position-specific coaching playbooks (Front Wing smashes, Center Pivot interceptions, Base Defender deep high clears, and 24-24 deuce pressure tactics).

8. **Data Management**
   - Generate synthetic match telemetry on demand.
   - Upload and validate external match CSV files with column checking and live data preview.
   - Export player analytics reports as formatted `.csv` files.
   - Reset button to restore pristine 18-player baseline data at any time.

9. **About Project**
   - Complete academic documentation, problem formulation, mathematical models, Ball Badminton sport rules, and technology stack breakdown for college review / viva examination.

---

## 🛠 Technology Stack

| Layer | Technologies Used |
|---|---|
| **Frontend UI** | React.js (v19), Vite, Tailwind CSS (v4), Lucide Icons |
| **Data Visualization** | Recharts (Radar, Line, Bar, Donut, Histograms) |
| **Backend API** | Python 3.13, FastAPI, Uvicorn, Pydantic |
| **Machine Learning** | XGBoost (v3.4), Scikit-Learn |
| **Data Processing** | Pandas, NumPy |
| **Database** | SQLite3 (`ball_badminton.db`) |

---

## 🔬 Machine Learning Pipeline & Architecture

### Feature Vector ($X \in \mathbb{R}^{10}$)
1. `successful_serves`: Number of legal, point-initiating serves
2. `service_errors`: Service faults or foot faults
3. `successful_returns`: Defensive retrievals kept in play
4. `rally_success_rate`: Percentage of rallies won ($\%$)
5. `attack_efficiency`: Smash and drop conversion percentage ($\%$)
6. `defensive_effectiveness`: Base court retrieval percentage ($\%$)
7. `unforced_errors`: Errant shots, net catches, or out-of-court returns
8. `recent_win_rate`: Win rate over the past 5 matches ($\%$)
9. `consistency_score`: Scoring stability index ($\%$)
10. `avg_points_scored`: Average points won per 29-point set

### XGBoost Model Configuration
- **Algorithm**: Extreme Gradient Boosting Regressor (`xgb.XGBRegressor`)
- **Objective**: `reg:squarederror`
- **Trees (`n_estimators`)**: 140
- **Max Tree Depth**: 5
- **Learning Rate (`eta`)**: 0.06
- **Subsample Ratio**: 0.85
- **Column Sample Ratio**: 0.85
- **L1 / L2 Regularization**: $\alpha = 0.1, \lambda = 1.0$
- **Train/Test Split**: 80% Training / 20% Testing

### Evaluation Metrics (Synthetic Benchmark)
- **Coefficient of Determination ($R^2$)**: $\approx 0.9675$
- **Mean Absolute Error (MAE)**: $\approx 1.628$ points
- **Root Mean Squared Error (RMSE)**: $\approx 2.061$ points

---

## 🏁 Quick Start & Execution Instructions

### Option 1: One-Click Unified Launch (Recommended)
Double-click `run_app.bat` or execute in PowerShell:
```powershell
.\run_app.bat
```
This automatically verifies dependencies, seeds the database, trains/loads the XGBoost model, starts the FastAPI server on port 8000, and opens `http://localhost:8000` in your default browser.

### Option 2: Full-Stack Development Mode
```powershell
.\start_dev.bat
```
- **Backend API**: `http://localhost:8000` (FastAPI Swagger docs at `http://localhost:8000/docs`)
- **Frontend App**: `http://localhost:3000` (Vite Hot-Reload)

---

## 📌 Academic Viva & Demonstration Talking Points

1. **Why Ball Badminton?**
   - Ball Badminton is an indigenous Indian sport with unique fast-paced 5-player court mechanics and a 29-point format. Standard badminton models do not map directly to wool-ball aerodynamics or 5-position squad rotations.

2. **Why XGBoost over simple linear regression?**
   - Sports performance exhibits complex non-linear feature interactions (e.g., high attack efficiency is only valuable if unforced errors are kept low; error penalties compound exponentially in late-set 24-24 deuce situations). XGBoost's gradient-boosted decision trees naturally capture these interaction effects without requiring manual polynomial feature engineering.

3. **Is the machine learning model genuinely executing?**
   - Yes. The backend utilizes the official `xgboost` Python package (`xgboost-3.4.1`). The model file is persisted at `backend/data/trained_xgb_model.json`, and inference is run live on every prediction request.

4. **How are predictions explained to the coach?**
   - Rather than acting as an opaque black-box, the system computes local directional feature attribution and calculates a calibrated 95% confidence interval using the model's test-set RMSE.
