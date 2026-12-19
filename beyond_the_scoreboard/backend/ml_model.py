import os
import json
import numpy as np
import pandas as pd
from datetime import datetime
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error, root_mean_squared_error

MODEL_DIR = os.path.join(os.path.dirname(__file__), "data")
MODEL_FILE = os.path.join(MODEL_DIR, "trained_xgb_model.json")
METRICS_FILE = os.path.join(MODEL_DIR, "model_metrics.json")
DATASET_CSV = os.path.join(MODEL_DIR, "synthetic_matches.csv")

FEATURE_COLUMNS = [
    "successful_serves",
    "service_errors",
    "successful_returns",
    "rally_success_rate",
    "attack_efficiency",
    "defensive_effectiveness",
    "unforced_errors",
    "recent_win_rate",
    "consistency_score",
    "avg_points_scored"
]

FEATURE_DISPLAY_NAMES = {
    "successful_serves": "Successful Serves",
    "service_errors": "Service Errors",
    "successful_returns": "Successful Returns",
    "rally_success_rate": "Rally Success Rate (%)",
    "attack_efficiency": "Attack Efficiency (%)",
    "defensive_effectiveness": "Defensive Effectiveness (%)",
    "unforced_errors": "Unforced Errors",
    "recent_win_rate": "Recent Win Rate (%)",
    "consistency_score": "Consistency Score (%)",
    "avg_points_scored": "Avg Points Scored"
}

FEATURE_BENCHMARKS = {
    "successful_serves": {"target": 18, "min": 6, "direction": "higher"},
    "service_errors": {"target": 1.5, "max": 4.5, "direction": "lower"},
    "successful_returns": {"target": 35, "min": 14, "direction": "higher"},
    "rally_success_rate": {"target": 75.0, "min": 52.0, "direction": "higher"},
    "attack_efficiency": {"target": 78.0, "min": 48.0, "direction": "higher"},
    "defensive_effectiveness": {"target": 80.0, "min": 50.0, "direction": "higher"},
    "unforced_errors": {"target": 2.5, "max": 6.5, "direction": "lower"},
    "recent_win_rate": {"target": 70.0, "min": 35.0, "direction": "higher"},
    "consistency_score": {"target": 82.0, "min": 55.0, "direction": "higher"},
    "avg_points_scored": {"target": 21.0, "min": 11.0, "direction": "higher"}
}

def generate_synthetic_dataset(num_samples: int = 1200, random_state: int = 42) -> pd.DataFrame:
    """
    Generates a realistic, domain-accurate synthetic dataset for Ball Badminton match statistics.
    Simulates physical correlations:
    - Net attackers have higher attack efficiency and points, but slightly more unforced errors.
    - Base defenders have higher defensive effectiveness and return counts, fewer unforced errors.
    - Consistency dampens variance across matches.
    """
    np.random.seed(random_state)
    
    # Generate latent player ability (normal distribution)
    latent_ability = np.random.normal(loc=65, scale=14, size=num_samples)
    latent_ability = np.clip(latent_ability, 30, 96)
    
    # Generate features conditioned on latent ability
    successful_serves = np.round(np.clip(latent_ability * 0.22 + np.random.normal(0, 2.5, num_samples), 4, 28)).astype(int)
    service_errors = np.round(np.clip((100 - latent_ability) * 0.06 + np.random.normal(0, 1.2, num_samples), 0, 7)).astype(int)
    
    successful_returns = np.round(np.clip(latent_ability * 0.38 + np.random.normal(0, 4.0, num_samples), 8, 48)).astype(int)
    unforced_errors = np.round(np.clip((100 - latent_ability) * 0.12 + np.random.normal(0, 1.8, num_samples), 1, 14)).astype(int)
    
    rally_success_rate = np.round(np.clip(latent_ability * 0.85 + np.random.normal(0, 4.5, num_samples), 35.0, 96.0), 1)
    attack_efficiency = np.round(np.clip(latent_ability * 0.88 + np.random.normal(0, 5.0, num_samples), 30.0, 97.0), 1)
    defensive_effectiveness = np.round(np.clip(latent_ability * 0.86 + np.random.normal(0, 4.8, num_samples), 32.0, 98.0), 1)
    
    recent_win_rate = np.round(np.clip(latent_ability * 0.90 + np.random.normal(0, 6.0, num_samples), 15.0, 95.0), 1)
    consistency_score = np.round(np.clip(latent_ability * 0.82 + np.random.normal(0, 5.0, num_samples), 38.0, 96.0), 1)
    avg_points_scored = np.round(np.clip(latent_ability * 0.25 + np.random.normal(0, 2.5, num_samples), 6.0, 28.5), 1)
    
    # Ball badminton ground-truth performance evaluation logic:
    # 1. Serving Efficiency (15%)
    serve_denom = np.maximum(successful_serves + service_errors, 1)
    serve_eff = (successful_serves / serve_denom) * 100.0
    
    # 2. Return & Error Ratio (20%)
    ret_denom = np.maximum(successful_returns + unforced_errors, 1)
    return_ratio = (successful_returns / ret_denom) * 100.0
    
    # 3. Dynamic gameplay contribution (Attack 20%, Defense 15%, Rally 15%)
    # 4. Consistency & Win factor (15%)
    
    target_score = (
        0.14 * serve_eff +
        0.18 * return_ratio +
        0.18 * attack_efficiency +
        0.16 * defensive_effectiveness +
        0.14 * rally_success_rate +
        0.10 * consistency_score +
        0.10 * (avg_points_scored / 28.0 * 100.0)
    )
    
    # Add non-linear interaction bonus (e.g. high attack synergy with low unforced errors)
    synergy = np.where((attack_efficiency > 75) & (unforced_errors < 4), 3.5, 0.0)
    penalty = np.where((unforced_errors > 8) | (service_errors > 4), -4.0, 0.0)
    noise = np.random.normal(0, 1.8, num_samples)
    
    final_score = np.round(np.clip(target_score + synergy + penalty + noise, 35.0, 98.5), 1)
    
    df = pd.DataFrame({
        "successful_serves": successful_serves,
        "service_errors": service_errors,
        "successful_returns": successful_returns,
        "rally_success_rate": rally_success_rate,
        "attack_efficiency": attack_efficiency,
        "defensive_effectiveness": defensive_effectiveness,
        "unforced_errors": unforced_errors,
        "recent_win_rate": recent_win_rate,
        "consistency_score": consistency_score,
        "avg_points_scored": avg_points_scored,
        "performance_score": final_score
    })
    
    return df

class BallBadmintonMLPredictor:
    def __init__(self):
        self.model = None
        self.metrics = None
        self.feature_means = {}
        self.feature_stds = {}
        self.load_or_train()

    def train_model(self, force: bool = False):
        os.makedirs(MODEL_DIR, exist_ok=True)
        print("[ML Module] Generating synthetic Ball Badminton match analytics dataset...")
        df = generate_synthetic_dataset(num_samples=1500, random_state=42)
        df.to_csv(DATASET_CSV, index=False)
        
        # Calculate feature distributions for SHAP/importance baseline
        self.feature_means = df[FEATURE_COLUMNS].mean().to_dict()
        self.feature_stds = df[FEATURE_COLUMNS].std().to_dict()

        X = df[FEATURE_COLUMNS]
        y = df["performance_score"]

        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )

        print("[ML Module] Training XGBoost Regressor with 120 estimators...")
        model = xgb.XGBRegressor(
            n_estimators=140,
            max_depth=5,
            learning_rate=0.06,
            subsample=0.85,
            colsample_bytree=0.85,
            reg_alpha=0.1,
            reg_lambda=1.0,
            random_state=42,
            n_jobs=2
        )

        model.fit(X_train, y_train)

        # Predictions on test set
        y_pred = model.predict(X_test)

        r2 = float(r2_score(y_test, y_pred))
        mae = float(mean_absolute_error(y_test, y_pred))
        rmse = float(root_mean_squared_error(y_test, y_pred))

        # Feature importances
        importance_dict = {}
        raw_importances = model.feature_importances_
        for feat, imp in zip(FEATURE_COLUMNS, raw_importances):
            importance_dict[feat] = round(float(imp) * 100, 2)

        # Sort feature importances descending
        sorted_importance = dict(sorted(importance_dict.items(), key=lambda item: item[1], reverse=True))

        metrics_payload = {
            "model_type": "XGBoost Regressor (Extreme Gradient Boosting)",
            "trained_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "dataset_samples": len(df),
            "train_samples": len(X_train),
            "test_samples": len(X_test),
            "evaluation_metrics": {
                "r2_score": round(r2, 4),
                "mae": round(mae, 3),
                "rmse": round(rmse, 3),
                "train_test_split": "80 / 20"
            },
            "hyperparameters": {
                "n_estimators": 140,
                "max_depth": 5,
                "learning_rate": 0.06,
                "subsample": 0.85,
                "colsample_bytree": 0.85,
                "reg_alpha": 0.1,
                "reg_lambda": 1.0
            },
            "feature_importance": sorted_importance,
            "feature_means": self.feature_means,
            "feature_stds": self.feature_stds,
            "is_synthetic": True,
            "note": "Prototype evaluation results computed on domain-specific synthetic Ball Badminton dataset."
        }

        # Save model and metrics
        model.save_model(MODEL_FILE)
        with open(METRICS_FILE, "w") as f:
            json.dump(metrics_payload, f, indent=2)

        self.model = model
        self.metrics = metrics_payload
        print(f"[ML Module] Training complete. R²: {r2:.4f}, MAE: {mae:.3f}, RMSE: {rmse:.3f}")

    def load_or_train(self):
        if os.path.exists(MODEL_FILE) and os.path.exists(METRICS_FILE):
            try:
                self.model = xgb.XGBRegressor()
                self.model.load_model(MODEL_FILE)
                with open(METRICS_FILE, "r") as f:
                    self.metrics = json.load(f)
                self.feature_means = self.metrics.get("feature_means", {})
                self.feature_stds = self.metrics.get("feature_stds", {})
                print("[ML Module] Existing trained XGBoost model and metrics loaded successfully.")
                return
            except Exception as e:
                print(f"[ML Module] Could not load saved model ({e}), retraining...")
        
        self.train_model(force=True)

    def classify_score(self, score: float) -> dict:
        if score >= 85.0:
            return {
                "category": "Elite Performer",
                "tier": "Tier 1",
                "badge_color": "emerald",
                "description": "Exhibits tournament-winning mastery across offensive smashes, defensive positioning, and minimal error count."
            }
        elif score >= 70.0:
            return {
                "category": "Advanced Performer",
                "tier": "Tier 2",
                "badge_color": "blue",
                "description": "Consistent high-impact play with strong rally command and solid serve execution."
            }
        elif score >= 55.0:
            return {
                "category": "Intermediate Performer",
                "tier": "Tier 3",
                "badge_color": "amber",
                "description": "Solid foundation in court movement and returns; needs sharpening in error reduction and net conversion."
            }
        else:
            return {
                "category": "Developing Performer",
                "tier": "Tier 4",
                "badge_color": "orange",
                "description": "Emerging talent requiring focused tactical conditioning in serve reliability and defensive depth."
            }

    def generate_recommendations(self, features: dict) -> list:
        recs = []
        
        # Service errors
        if features.get("service_errors", 0) >= 3.0:
            recs.append({
                "area": "Service Precision",
                "type": "High Priority",
                "observation": f"Service error rate is elevated ({features.get('service_errors')} faults).",
                "action": "Execute 50 daily regulated underhand/lob services focusing on clearing the high net safely into the opponent's rear court corners."
            })
        
        # Unforced errors
        if features.get("unforced_errors", 0) >= 4.5:
            recs.append({
                "area": "Error Mitigation",
                "type": "High Priority",
                "observation": f"Unforced errors ({features.get('unforced_errors')}) are conceding free points in crucial 29-point sets.",
                "action": "Adopt conservative shot selection when out of position; prioritize clearing deep over low-percentage wrist flicks."
            })
            
        # Attack efficiency
        if features.get("attack_efficiency", 0) < 65.0:
            recs.append({
                "area": "Offensive Conversion",
                "type": "Medium Priority",
                "observation": f"Attack efficiency is {features.get('attack_efficiency')}%, leaving points on the table during net rallies.",
                "action": "Work with the Center Pivot to set up overhead smashes targeting side alleys rather than direct baseline exchanges."
            })

        # Defensive effectiveness
        if features.get("defensive_effectiveness", 0) < 68.0:
            recs.append({
                "area": "Defensive Stability",
                "type": "Medium Priority",
                "observation": f"Defensive effectiveness is {features.get('defensive_effectiveness')}%.",
                "action": "Enhance lateral footwork on the base court to effectively retrieve heavy wool-ball smashes."
            })

        # Rally success rate
        if features.get("rally_success_rate", 0) < 65.0:
            recs.append({
                "area": "Rally Endurance",
                "type": "Medium Priority",
                "observation": f"Rally win rate is below 65% ({features.get('rally_success_rate')}%).",
                "action": "Incorporate multi-ball shadow drills to sustain long rallies beyond 12+ exchanges without losing court shape."
            })

        # Consistency
        if features.get("consistency_score", 0) < 70.0:
            recs.append({
                "area": "Mental & Physical Consistency",
                "type": "Growth Area",
                "observation": f"Consistency score ({features.get('consistency_score')}%) reflects mid-match scoring dips.",
                "action": "Implement match-situation conditioning drills simulating late-set pressure at 24-24 deuce situations."
            })

        if not recs:
            recs.append({
                "area": "Elite Mastery Maintenance",
                "type": "Excellence",
                "observation": "Metrics are well-balanced across all offensive and defensive parameters.",
                "action": "Maintain peak physical stamina and mentor developing teammates in transition play."
            })

        return recs

    def predict(self, feature_input: dict) -> dict:
        """
        Runs XGBoost inference on input features and generates full analytical attribution.
        """
        # Ensure model is ready
        if self.model is None:
            self.load_or_train()

        # Format input vector
        row = [float(feature_input.get(col, 0.0)) for col in FEATURE_COLUMNS]
        X_in = pd.DataFrame([row], columns=FEATURE_COLUMNS)

        # Model prediction
        predicted_score = float(self.model.predict(X_in)[0])
        predicted_score = round(max(30.0, min(99.0, predicted_score)), 1)

        # Classification
        classification = self.classify_score(predicted_score)

        # Confidence interval using model RMSE
        rmse = self.metrics["evaluation_metrics"]["rmse"]
        ci_lower = round(max(25.0, predicted_score - 1.96 * rmse), 1)
        ci_upper = round(min(100.0, predicted_score + 1.96 * rmse), 1)

        # Calculate feature contributions for this specific prediction
        feature_contributions = []
        for col in FEATURE_COLUMNS:
            val = float(feature_input.get(col, 0.0))
            mean_val = self.feature_means.get(col, 50.0)
            std_val = self.feature_stds.get(col, 10.0)
            weight = self.metrics.get("feature_importance", {}).get(col, 10.0)
            
            # Directional impact: does this feature elevate or depress performance?
            benchmark = FEATURE_BENCHMARKS.get(col, {})
            is_positive = True
            if benchmark.get("direction") == "lower":
                diff = mean_val - val  # Lower is better, so if val < mean, impact is positive
            else:
                diff = val - mean_val

            impact_val = round((diff / (std_val + 1e-5)) * (weight / 10.0), 2)
            
            feature_contributions.append({
                "feature": col,
                "display_name": FEATURE_DISPLAY_NAMES.get(col, col),
                "value": val,
                "mean_reference": round(mean_val, 2),
                "impact": impact_val,
                "impact_type": "Positive" if impact_val >= 0 else "Negative",
                "importance_weight": weight
            })

        # Sort feature contributions by absolute impact magnitude
        feature_contributions.sort(key=lambda x: abs(x["impact"]), reverse=True)

        # Coaching recommendations
        recommendations = self.generate_recommendations(feature_input)

        return {
            "predicted_score": predicted_score,
            "classification": classification,
            "confidence_interval": {
                "lower_bound": ci_lower,
                "upper_bound": ci_upper,
                "confidence_level": "95%",
                "model_rmse": rmse
            },
            "top_features": feature_contributions[:6],
            "all_feature_contributions": feature_contributions,
            "recommendations": recommendations,
            "model_metadata": {
                "algorithm": "XGBoost Regressor (Extreme Gradient Boosting)",
                "r2_score": self.metrics["evaluation_metrics"]["r2_score"],
                "mae": self.metrics["evaluation_metrics"]["mae"],
                "rmse": self.metrics["evaluation_metrics"]["rmse"],
                "is_synthetic_demonstration": True
            }
        }

# Global singleton
predictor = BallBadmintonMLPredictor()
