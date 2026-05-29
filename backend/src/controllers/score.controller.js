import {
  getLeaderboard,
  getScoresForUser,
} from '../services/score.service.js';

function toPublicScore(score) {
  return {
    id: score._id,
    category: score.category,
    score: score.score,
    total: score.answers.length,
    answers: score.answers,
    createdAt: score.createdAt,
  };
}

export async function listMyScores(req, res, next) {
  try {
    const scores = await getScoresForUser(req.user.id);
    res.success({ scores: scores.map(toPublicScore) });
  } catch (error) {
    next(error);
  }
}

export async function listLeaderboard(_req, res, next) {
  try {
    const leaderboards = await getLeaderboard();
    res.success({ leaderboards });
  } catch (error) {
    next(error);
  }
}
