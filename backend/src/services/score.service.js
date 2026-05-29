import Question from '../models/Question.js';
import Score from '../models/Score.js';

async function getActiveCategories() {
  const categories = await Question.distinct('category', { isActive: true });
  return categories.map((category) => category.trim()).filter(Boolean);
}

function scoreUsesOnlyActiveQuestions(score) {
  if (!score.answers?.length) {
    return false;
  }

  return score.answers.every((answer) => {
    const question = answer.questionId;

    return (
      question
      && typeof question === 'object'
      && question.isActive
      && typeof question.text === 'string'
      && question.text.trim().length > 0
    );
  });
}

export async function getScoresForUser(userId) {
  const activeCategories = await getActiveCategories();

  if (activeCategories.length === 0) {
    return [];
  }

  const scores = await Score.find({
    userId,
    category: { $in: activeCategories },
  })
    .sort({ createdAt: -1 })
    .populate({
      path: 'answers.questionId',
      select: 'text options category isActive',
    });

  return scores.filter(scoreUsesOnlyActiveQuestions);
}

export async function getLeaderboard() {
  const activeCategories = await getActiveCategories();

  if (activeCategories.length === 0) {
    return [];
  }

  const rows = await Score.aggregate([
    {
      $match: {
        category: { $in: activeCategories },
      },
    },
    {
      $group: {
        _id: { userId: '$userId', category: '$category' },
        score: { $max: '$score' },
      },
    },
    {
      $lookup: {
        from: 'users',
        localField: '_id.userId',
        foreignField: '_id',
        as: 'user',
      },
    },
    { $unwind: '$user' },
    {
      $project: {
        _id: 0,
        category: '$_id.category',
        userId: '$_id.userId',
        username: '$user.username',
        score: 1,
      },
    },
    { $sort: { category: 1, score: -1, username: 1 } },
  ]);

  const byCategory = new Map();

  rows.forEach((row) => {
    if (!byCategory.has(row.category)) {
      byCategory.set(row.category, []);
    }

    byCategory.get(row.category).push({
      userId: row.userId,
      username: row.username,
      score: row.score,
    });
  });

  const activeCategorySet = new Set(activeCategories);

  return [...byCategory.entries()]
    .filter(([category]) => activeCategorySet.has(category?.trim?.() || ''))
    .sort(([categoryA], [categoryB]) => categoryA.localeCompare(categoryB))
    .map(([category, entries]) => ({
      category,
      entries,
    }));
}
