import sqlite3
import os
from contextlib import contextmanager

DB_DIR = os.path.join(os.path.dirname(__file__), "data")
DB_PATH = os.path.join(DB_DIR, "ball_badminton.db")

os.makedirs(DB_DIR, exist_ok=True)

@contextmanager
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()

def init_db():
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Players Table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS players (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            player_code TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            age INTEGER NOT NULL,
            position TEXT NOT NULL,
            team TEXT NOT NULL,
            matches_played INTEGER DEFAULT 0,
            matches_won INTEGER DEFAULT 0,
            win_percentage REAL DEFAULT 0.0,
            avg_points_scored REAL DEFAULT 0.0,
            error_rate REAL DEFAULT 0.0,
            overall_score REAL DEFAULT 0.0,
            performance_category TEXT DEFAULT 'Developing Performer',
            avatar_seed TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        """)

        # Matches Table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS matches (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            match_code TEXT UNIQUE NOT NULL,
            tournament TEXT NOT NULL,
            match_date TEXT NOT NULL,
            team_a TEXT NOT NULL,
            team_b TEXT NOT NULL,
            score_line TEXT NOT NULL,
            winner_team TEXT NOT NULL,
            status TEXT DEFAULT 'Completed'
        );
        """)

        # Match Player Statistics Table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS match_player_stats (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            match_id INTEGER NOT NULL,
            player_id INTEGER NOT NULL,
            team TEXT NOT NULL,
            points_scored INTEGER NOT NULL,
            successful_serves INTEGER NOT NULL,
            service_errors INTEGER NOT NULL,
            successful_returns INTEGER NOT NULL,
            unforced_errors INTEGER NOT NULL,
            rally_success_rate REAL NOT NULL,
            attack_efficiency REAL NOT NULL,
            defensive_effectiveness REAL NOT NULL,
            consistency_score REAL NOT NULL,
            match_outcome TEXT NOT NULL,
            calculated_performance_score REAL NOT NULL,
            FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE,
            FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE
        );
        """)

        conn.commit()

if __name__ == "__main__":
    init_db()
    print("Database schema initialized successfully at:", DB_PATH)
