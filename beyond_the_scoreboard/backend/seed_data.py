import sqlite3
import random
from database import get_db, init_db
from ml_model import predictor, FEATURE_COLUMNS

def seed_database():
    init_db()
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Check if already seeded
        cursor.execute("SELECT COUNT(*) FROM players")
        if cursor.fetchone()[0] > 0:
            print("[Seed Data] Database already contains player records. Cleaning and reseeding...")
            cursor.execute("DELETE FROM match_player_stats")
            cursor.execute("DELETE FROM matches")
            cursor.execute("DELETE FROM players")
            conn.commit()

        # 18 Realistic Ball Badminton Players
        players_data = [
            # Elite Tier
            ("BBP-101", "Rajesh Raman", 26, "Right Wing (Net / Attacker)", "Mysore Smashers", 42, 34, 81.0, 24.2, 4.2, 92.4, "Elite Performer", "rajesh"),
            ("BBP-102", "Arunachalam Karthik", 28, "Left Wing (Net / Attacker)", "Chennai Strikers", 50, 41, 82.0, 23.8, 4.6, 90.8, "Elite Performer", "arunachalam"),
            ("BBP-103", "Vigneshwaran S.", 25, "Center (Pivot / Playmaker)", "Bangalore Blasters", 38, 30, 78.9, 21.5, 3.8, 88.6, "Elite Performer", "vignesh"),
            ("BBP-104", "Manoj Kumar Reddy", 27, "Right Base (Deep Defense)", "Hyderabad Spikers", 45, 35, 77.8, 19.4, 3.5, 87.2, "Elite Performer", "manoj"),
            
            # Advanced Tier
            ("BBP-105", "Praveen Chandran", 24, "Left Base (Deep Defense)", "Kerala Warriors", 32, 23, 71.9, 18.2, 5.1, 82.5, "Advanced Performer", "praveen"),
            ("BBP-106", "Dhanush K.", 23, "Right Wing (Net / Attacker)", "Mysore Smashers", 29, 21, 72.4, 22.0, 5.8, 81.3, "Advanced Performer", "dhanush"),
            ("BBP-107", "Sai Teja Varma", 25, "Center (Pivot / Playmaker)", "Hyderabad Spikers", 36, 26, 72.2, 19.8, 4.9, 80.4, "Advanced Performer", "saiteja"),
            ("BBP-108", "Harish Balaji", 26, "Left Wing (Net / Attacker)", "Chennai Strikers", 34, 24, 70.6, 20.6, 5.4, 79.1, "Advanced Performer", "harish"),
            ("BBP-109", "Kiran Gowda", 27, "Left Base (Deep Defense)", "Bangalore Blasters", 40, 28, 70.0, 17.5, 4.7, 78.5, "Advanced Performer", "kiran"),
            ("BBP-110", "Surya Prakash", 24, "Center (Pivot / Playmaker)", "Coimbatore Kings", 28, 19, 67.9, 18.9, 5.9, 76.8, "Advanced Performer", "surya"),
            
            # Intermediate Tier
            ("BBP-111", "Aditya V.", 22, "Right Base (Deep Defense)", "Kerala Warriors", 22, 13, 59.1, 16.2, 6.5, 68.4, "Intermediate Performer", "aditya"),
            ("BBP-112", "Naveen Raj", 23, "Left Wing (Net / Attacker)", "Bangalore Blasters", 25, 14, 56.0, 17.8, 6.8, 66.2, "Intermediate Performer", "naveen"),
            ("BBP-113", "Shravan Shenoy", 21, "Right Wing (Net / Attacker)", "Mangalore Hawks", 18, 10, 55.6, 18.1, 7.2, 64.8, "Intermediate Performer", "shravan"),
            ("BBP-114", "Raghava Prasad", 25, "Center (Pivot / Playmaker)", "Mysore Smashers", 26, 14, 53.8, 16.5, 7.0, 63.5, "Intermediate Performer", "raghava"),
            ("BBP-115", "Deepak Anand", 22, "Left Base (Deep Defense)", "Chennai Strikers", 20, 11, 55.0, 15.4, 6.9, 62.0, "Intermediate Performer", "deepak"),
            
            # Developing Tier
            ("BBP-116", "Chetan Murthy", 20, "Right Wing (Net / Attacker)", "Mangalore Hawks", 14, 6, 42.9, 14.8, 8.4, 52.8, "Developing Performer", "chetan"),
            ("BBP-117", "Gautham Suresh", 21, "Center (Pivot / Playmaker)", "Kerala Warriors", 12, 5, 41.7, 13.9, 8.8, 50.4, "Developing Performer", "gautham"),
            ("BBP-118", "Rohan Venkatesh", 19, "Right Base (Deep Defense)", "Coimbatore Kings", 10, 4, 40.0, 12.8, 9.2, 48.6, "Developing Performer", "rohan")
        ]

        cursor.executemany("""
        INSERT INTO players (player_code, name, age, position, team, matches_played, matches_won, win_percentage, avg_points_scored, error_rate, overall_score, performance_category, avatar_seed)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, players_data)
        conn.commit()

        # Retrieve player IDs
        cursor.execute("SELECT id, name, player_code FROM players")
        player_rows = cursor.fetchall()
        player_map = {row["name"]: row["id"] for row in player_rows}

        # 8 High-Profile Simulated Ball Badminton Matches
        # Ball Badminton score format: Best of 3 sets to 29 points (e.g., 29-24, 29-27)
        matches_data = [
            ("MAT-2026-01", "National Ball Badminton Senior Championship - Final", "2026-03-12", "Mysore Smashers", "Bangalore Blasters", "29-26, 27-29, 29-24", "Mysore Smashers"),
            ("MAT-2026-02", "National Ball Badminton Senior Championship - Semi Final 1", "2026-03-11", "Mysore Smashers", "Chennai Strikers", "29-23, 29-27", "Mysore Smashers"),
            ("MAT-2026-03", "National Ball Badminton Senior Championship - Semi Final 2", "2026-03-11", "Bangalore Blasters", "Hyderabad Spikers", "29-25, 26-29, 29-27", "Bangalore Blasters"),
            ("MAT-2026-04", "South Zone Inter-State Ball Badminton Trophy", "2026-02-28", "Chennai Strikers", "Kerala Warriors", "29-21, 29-24", "Chennai Strikers"),
            ("MAT-2026-05", "South Zone Inter-State Ball Badminton Trophy - Quarter", "2026-02-27", "Hyderabad Spikers", "Coimbatore Kings", "29-18, 29-22", "Hyderabad Spikers"),
            ("MAT-2026-06", "Karnataka State Ball Badminton League - Round 4", "2026-02-15", "Bangalore Blasters", "Mangalore Hawks", "29-20, 29-19", "Bangalore Blasters"),
            ("MAT-2026-07", "All-India Inter-University Invitational", "2026-01-24", "Mysore Smashers", "Kerala Warriors", "29-22, 29-25", "Mysore Smashers"),
            ("MAT-2026-08", "All-India Inter-University Invitational - Group Stage", "2026-01-23", "Chennai Strikers", "Hyderabad Spikers", "26-29, 29-27, 27-29", "Hyderabad Spikers"),
        ]

        cursor.executemany("""
        INSERT INTO matches (match_code, tournament, match_date, team_a, team_b, score_line, winner_team)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """, matches_data)
        conn.commit()

        # Retrieve match IDs
        cursor.execute("SELECT id, match_code FROM matches")
        match_rows = cursor.fetchall()
        match_map = {row["match_code"]: row["id"] for row in match_rows}

        # Seed detailed match_player_stats for featured players across matches
        stats_data = [
            # Match 1: Rajesh Raman vs Vigneshwaran S.
            (match_map["MAT-2026-01"], player_map["Rajesh Raman"], "Mysore Smashers", 26, 21, 1, 38, 3, 86.4, 88.5, 82.0, 89.2, "Won", 93.5),
            (match_map["MAT-2026-01"], player_map["Dhanush K."], "Mysore Smashers", 22, 16, 2, 31, 5, 78.5, 80.2, 75.4, 80.0, "Won", 82.4),
            (match_map["MAT-2026-01"], player_map["Vigneshwaran S."], "Bangalore Blasters", 23, 19, 2, 35, 3, 82.1, 84.0, 86.5, 88.0, "Lost", 89.1),
            (match_map["MAT-2026-01"], player_map["Kiran Gowda"], "Bangalore Blasters", 18, 14, 3, 33, 4, 74.0, 72.5, 81.0, 77.5, "Lost", 78.2),

            # Match 2: Rajesh Raman vs Arunachalam Karthik
            (match_map["MAT-2026-02"], player_map["Rajesh Raman"], "Mysore Smashers", 25, 20, 2, 36, 4, 84.5, 86.0, 79.5, 87.0, "Won", 91.2),
            (match_map["MAT-2026-02"], player_map["Arunachalam Karthik"], "Chennai Strikers", 24, 18, 2, 37, 4, 83.0, 85.2, 80.4, 86.5, "Lost", 89.7),
            (match_map["MAT-2026-02"], player_map["Harish Balaji"], "Chennai Strikers", 19, 15, 3, 30, 5, 73.5, 76.0, 74.2, 78.0, "Lost", 77.8),

            # Match 3: Vigneshwaran S. vs Manoj Kumar Reddy
            (match_map["MAT-2026-03"], player_map["Vigneshwaran S."], "Bangalore Blasters", 24, 19, 1, 37, 3, 85.0, 86.2, 84.0, 90.0, "Won", 91.0),
            (match_map["MAT-2026-03"], player_map["Manoj Kumar Reddy"], "Hyderabad Spikers", 21, 17, 1, 39, 2, 81.2, 79.5, 91.0, 89.5, "Lost", 88.4),
            (match_map["MAT-2026-03"], player_map["Sai Teja Varma"], "Hyderabad Spikers", 19, 15, 3, 29, 4, 74.8, 77.2, 75.0, 79.2, "Lost", 79.0),

            # Match 4: Arunachalam Karthik vs Praveen Chandran
            (match_map["MAT-2026-04"], player_map["Arunachalam Karthik"], "Chennai Strikers", 26, 22, 1, 39, 3, 87.5, 89.0, 83.5, 91.0, "Won", 92.8),
            (match_map["MAT-2026-04"], player_map["Praveen Chandran"], "Kerala Warriors", 17, 14, 2, 34, 4, 75.0, 71.0, 84.0, 79.5, "Lost", 80.5),
            (match_map["MAT-2026-04"], player_map["Aditya V."], "Kerala Warriors", 15, 12, 4, 26, 6, 68.2, 65.0, 73.5, 71.0, "Lost", 69.1),

            # Match 5: Manoj Kumar Reddy vs Surya Prakash
            (match_map["MAT-2026-05"], player_map["Manoj Kumar Reddy"], "Hyderabad Spikers", 22, 19, 1, 41, 2, 84.0, 81.5, 93.0, 90.5, "Won", 90.2),
            (match_map["MAT-2026-06"], player_map["Naveen Raj"], "Bangalore Blasters", 18, 13, 4, 27, 5, 69.5, 72.0, 68.0, 70.0, "Won", 67.8),
            (match_map["MAT-2026-06"], player_map["Shravan Shenoy"], "Mangalore Hawks", 16, 11, 4, 24, 7, 64.0, 67.5, 63.0, 65.0, "Lost", 63.2),
            (match_map["MAT-2026-06"], player_map["Chetan Murthy"], "Mangalore Hawks", 13, 9, 5, 21, 8, 58.0, 60.5, 59.0, 58.5, "Lost", 53.0),
        ]

        cursor.executemany("""
        INSERT INTO match_player_stats (
            match_id, player_id, team, points_scored, successful_serves, service_errors,
            successful_returns, unforced_errors, rally_success_rate, attack_efficiency,
            defensive_effectiveness, consistency_score, match_outcome, calculated_performance_score
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, stats_data)
        conn.commit()

        print("[Seed Data] Successfully seeded 18 players, 8 matches, and match player statistics.")

if __name__ == "__main__":
    seed_database()
