import client from './client.js';

export async function getLeaderboard() {
  const data = await client.get('/leaderboard');
  return data.leaderboards;
}
