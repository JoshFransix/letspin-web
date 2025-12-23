/**
 * Backend API Client
 * Connects to NestJS backend for room data, user stats, and leaderboards
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api/v1';

class ApiService {
  async fetchRooms(params = {}) {
    const { status, limit = 50, offset = 0 } = params;
    const queryParams = new URLSearchParams({ limit, offset });
    if (status !== undefined) queryParams.append('status', status);
    
    const response = await fetch(`${API_BASE_URL}/rooms?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch rooms');
    return response.json();
  }

  async fetchRoomById(roomId) {
    const response = await fetch(`${API_BASE_URL}/rooms/${roomId}`);
    if (!response.ok) throw new Error('Failed to fetch room');
    return response.json();
  }

  async fetchRoomPlayers(roomId) {
    const response = await fetch(`${API_BASE_URL}/rooms/${roomId}/players`);
    if (!response.ok) throw new Error('Failed to fetch room players');
    return response.json();
  }

  async fetchCompletedGames(params = {}) {
    const { limit = 50, offset = 0 } = params;
    const queryParams = new URLSearchParams({ limit, offset });
    
    const response = await fetch(`${API_BASE_URL}/rooms/history/completed?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch completed games');
    return response.json();
  }

  async fetchUserProfile(address) {
    const response = await fetch(`${API_BASE_URL}/users/${address}`);
    if (!response.ok) throw new Error('Failed to fetch user profile');
    return response.json();
  }

  async fetchUserStats(address) {
    const response = await fetch(`${API_BASE_URL}/users/${address}/stats`);
    if (!response.ok) throw new Error('Failed to fetch user stats');
    return response.json();
  }

  async fetchUserHistory(address, params = {}) {
    const { limit = 50, offset = 0 } = params;
    const queryParams = new URLSearchParams({ limit, offset });
    
    const response = await fetch(`${API_BASE_URL}/users/${address}/history?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch user history');
    return response.json();
  }

  async fetchTopWinners(limit = 100) {
    const response = await fetch(`${API_BASE_URL}/leaderboard/top-winners?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch top winners');
    return response.json();
  }

  async fetchTopEarners(limit = 100) {
    const response = await fetch(`${API_BASE_URL}/leaderboard/top-earners?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch top earners');
    return response.json();
  }

  async fetchHighestWagered(limit = 100) {
    const response = await fetch(`${API_BASE_URL}/leaderboard/highest-wagered?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch highest wagered');
    return response.json();
  }

  async fetchRecentWinners(limit = 20) {
    const response = await fetch(`${API_BASE_URL}/leaderboard/recent-winners?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch recent winners');
    return response.json();
  }

  async fetchHealth() {
    const response = await fetch(`${API_BASE_URL.replace('/api/v1', '')}/health`);
    if (!response.ok) throw new Error('Failed to fetch health');
    return response.json();
  }
}

export default new ApiService();
