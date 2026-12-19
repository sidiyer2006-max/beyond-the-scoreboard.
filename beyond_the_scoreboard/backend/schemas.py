from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

class PlayerCreate(BaseModel):
    name: str
    age: int
    position: str
    team: str
    matches_played: int = 0
    matches_won: int = 0
    win_percentage: float = 0.0
    avg_points_scored: float = 0.0
    error_rate: float = 0.0
    overall_score: float = 50.0
    performance_category: Optional[str] = "Intermediate Performer"

class PlayerUpdate(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None
    position: Optional[str] = None
    team: Optional[str] = None
    matches_played: Optional[int] = None
    matches_won: Optional[int] = None
    win_percentage: Optional[float] = None
    avg_points_scored: Optional[float] = None
    error_rate: Optional[float] = None
    overall_score: Optional[float] = None
    performance_category: Optional[str] = None

class PredictionRequest(BaseModel):
    player_id: Optional[int] = None
    successful_serves: float = Field(..., ge=0, le=40, description="Successful serves in match")
    service_errors: float = Field(..., ge=0, le=20, description="Service faults/errors")
    successful_returns: float = Field(..., ge=0, le=80, description="Successful returns retrieved")
    rally_success_rate: float = Field(..., ge=0, le=100, description="Rally win percentage")
    attack_efficiency: float = Field(..., ge=0, le=100, description="Smash/drop kill rate")
    defensive_effectiveness: float = Field(..., ge=0, le=100, description="Defensive retrieval rate")
    unforced_errors: float = Field(..., ge=0, le=30, description="Unforced errors conceded")
    recent_win_rate: float = Field(..., ge=0, le=100, description="Recent 5-match win rate")
    consistency_score: float = Field(..., ge=0, le=100, description="Scoring consistency metric")
    avg_points_scored: float = Field(..., ge=0, le=35, description="Average points scored per set")

class MatchStatCreate(BaseModel):
    match_id: int
    player_id: int
    team: str
    points_scored: int
    successful_serves: int
    service_errors: int
    successful_returns: int
    unforced_errors: int
    rally_success_rate: float
    attack_efficiency: float
    defensive_effectiveness: float
    consistency_score: float
    match_outcome: str
