// API client service for Beyond the Scoreboard
const API_BASE = '/api';

export async function fetchDashboardStats() {
  const res = await fetch(`${API_BASE}/dashboard/stats`);
  if (!res.ok) throw new Error('Failed to load dashboard statistics');
  return res.json();
}

export async function fetchPlayers(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.position && params.position !== 'All') query.append('position', params.position);
  if (params.category && params.category !== 'All') query.append('category', params.category);
  
  const res = await fetch(`${API_BASE}/players?${query.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch players list');
  return res.json();
}

export async function fetchPlayer(playerId) {
  const res = await fetch(`${API_BASE}/players/${playerId}`);
  if (!res.ok) throw new Error(`Failed to fetch player ${playerId}`);
  return res.json();
}

export async function createPlayer(playerData) {
  const res = await fetch(`${API_BASE}/players`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(playerData)
  });
  if (!res.ok) throw new Error('Failed to create new player');
  return res.json();
}

export async function updatePlayer(playerId, playerData) {
  const res = await fetch(`${API_BASE}/players/${playerId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(playerData)
  });
  if (!res.ok) throw new Error('Failed to update player');
  return res.json();
}

export async function deletePlayer(playerId) {
  const res = await fetch(`${API_BASE}/players/${playerId}`, {
    method: 'DELETE'
  });
  if (!res.ok) throw new Error('Failed to delete player');
  return res.json();
}

export async function fetchMatches() {
  const res = await fetch(`${API_BASE}/matches`);
  if (!res.ok) throw new Error('Failed to fetch matches');
  return res.json();
}

export async function fetchMatchDetails(matchId) {
  const res = await fetch(`${API_BASE}/matches/${matchId}`);
  if (!res.ok) throw new Error(`Failed to fetch match ${matchId}`);
  return res.json();
}

export async function fetchMatchComparison(matchId, p1Id, p2Id) {
  const res = await fetch(`${API_BASE}/matches/${matchId}/compare?player1_id=${p1Id}&player2_id=${p2Id}`);
  if (!res.ok) throw new Error('Failed to compare match players');
  return res.json();
}

export async function fetchPlayerEvaluation(playerId) {
  const res = await fetch(`${API_BASE}/evaluation/${playerId}`);
  if (!res.ok) throw new Error(`Failed to evaluate player ${playerId}`);
  return res.json();
}

export async function runXGBoostPrediction(inputFeatures) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inputFeatures)
  });
  if (!res.ok) throw new Error('Prediction API request failed');
  return res.json();
}

export async function fetchModelInfo() {
  const res = await fetch(`${API_BASE}/model/info`);
  if (!res.ok) throw new Error('Failed to fetch model info');
  return res.json();
}

export async function fetchPlayerComparison(p1Id, p2Id) {
  const res = await fetch(`${API_BASE}/comparison?p1_id=${p1Id}&p2_id=${p2Id}`);
  if (!res.ok) throw new Error('Failed to compare players');
  return res.json();
}

export async function fetchPerformanceInsights() {
  const res = await fetch(`${API_BASE}/insights`);
  if (!res.ok) throw new Error('Failed to load insights');
  return res.json();
}

export async function generateSampleData(count = 5) {
  const res = await fetch(`${API_BASE}/data/generate-sample?count=${count}`, {
    method: 'POST'
  });
  if (!res.ok) throw new Error('Failed to generate sample data');
  return res.json();
}

export async function resetDatabase() {
  const res = await fetch(`${API_BASE}/data/reset`, {
    method: 'POST'
  });
  if (!res.ok) throw new Error('Failed to reset database');
  return res.json();
}

export async function uploadDataset(file) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_BASE}/data/upload`, {
    method: 'POST',
    body: formData
  });
  if (!res.ok) throw new Error('Upload failed');
  return res.json();
}
