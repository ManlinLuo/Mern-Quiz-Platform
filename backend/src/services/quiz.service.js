import Question from '../models/Question.js';
import Score from '../models/Score.js';
import { shuffleArray } from '../utils/shuffle.js';

const MIN_QUESTIONS = 6;
const MAX_QUESTIONS = 10;

function toPublicQuestion(question) {
  return {
    id: question._id,
    text: question.text,
    options: question.options,
    category: question.category,
  };
}

/** Fixed quiz length per category: always use the maximum allowed (up to 10) for fair scoring. */
function pickQuizSize(availableCount) {
  return Math.min(MAX_QUESTIONS, availableCount);
}

export async function getCategories() {
  return Question.distinct('category', { isActive: true });
}

export async function startQuiz(category) {
  const questions = await Question.find({ category, isActive: true });

  if (questions.length < MIN_QUESTIONS) {
    const error = new Error(
      `Not enough active questions in category "${category}". Need at least ${MIN_QUESTIONS}.`,
    );
    error.statusCode = 400;
    throw error;
  }

  const quizSize = pickQuizSize(questions.length);
  const selected = shuffleArray(questions).slice(0, quizSize);

  return {
    category,
    total: selected.length,
    questions: selected.map(toPublicQuestion),
  };
}

export async function submitQuiz(userId, category, answers) {
  const questionIds = answers.map((answer) => answer.questionId);
  const uniqueQuestionIds = new Set(questionIds);

  if (uniqueQuestionIds.size !== questionIds.length) {
    const error = new Error('Duplicate question answers are not allowed');
    error.statusCode = 400;
    throw error;
  }

  const questions = await Question.find({
    _id: { $in: questionIds },
    category,
    isActive: true,
  });

  if (questions.length !== answers.length) {
    const error = new Error('Submitted answers must match active questions in the selected category');
    error.statusCode = 400;
    throw error;
  }

  const questionMap = new Map(
    questions.map((question) => [question._id.toString(), question]),
  );

  const scoredAnswers = answers.map((answer) => {
    const question = questionMap.get(answer.questionId);
    const isCorrect = question.correctAnswer === answer.selectedAnswer;

    return {
      questionId: question._id,
      selectedAnswer: answer.selectedAnswer,
      isCorrect,
    };
  });

  const score = scoredAnswers.filter((answer) => answer.isCorrect).length;
  const savedScore = await Score.create({
    userId,
    category,
    score,
    answers: scoredAnswers,
  });

  return {
    id: savedScore._id,
    category: savedScore.category,
    score: savedScore.score,
    total: savedScore.answers.length,
    answers: savedScore.answers,
  };
}
