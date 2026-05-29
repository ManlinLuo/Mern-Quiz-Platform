import client from './client.js';

export async function getMyScores() {
  const data = await client.get('/scores/me');
  return data.scores;
}
