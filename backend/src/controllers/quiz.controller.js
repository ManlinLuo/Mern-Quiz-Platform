import { getCategories, startQuiz, submitQuiz } from '../services/quiz.service.js';

export async function listCategories(_req, res, next) {
  try {
    const categories = await getCategories();
    res.success({ categories });
  } catch (error) {
    next(error);
  }
}

export async function startQuizHandler(req, res, next) {
  try {
    const { category } = req.body;
    const data = await startQuiz(category);
    res.success(data);
  } catch (error) {
    next(error);
  }
}

export async function submitQuizHandler(req, res, next) {
  try {
    const { category, answers } = req.body;
    const data = await submitQuiz(req.user.id, category, answers);
    res.success(data, 201);
  } catch (error) {
    next(error);
  }
}
