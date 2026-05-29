import {
  bulkImportAdminQuestions,
  createAdminQuestion,
  deleteAdminQuestion,
  listAdminQuestions,
  toggleAdminQuestion,
  updateAdminQuestion,
} from '../services/admin.service.js';

export function pingAdmin(req, res) {
  res.success({
    status: 'ok',
    message: 'Admin route reachable',
    user: {
      id: req.user.id,
      username: req.user.username,
      role: req.user.role,
    },
  });
}

export async function listAdminQuestionsHandler(req, res, next) {
  try {
    const filters = {
      category: req.query.category,
    };

    if (typeof req.query.isActive === 'boolean') {
      filters.isActive = req.query.isActive;
    }

    const data = await listAdminQuestions(filters);
    res.success(data);
  } catch (error) {
    next(error);
  }
}

export async function createAdminQuestionHandler(req, res, next) {
  try {
    const data = await createAdminQuestion(req.body);
    res.success(data, 201);
  } catch (error) {
    next(error);
  }
}

export async function bulkImportAdminQuestionsHandler(req, res, next) {
  try {
    const data = await bulkImportAdminQuestions(req.body.questions);
    res.success(data, 201);
  } catch (error) {
    next(error);
  }
}

export async function updateAdminQuestionHandler(req, res, next) {
  try {
    const data = await updateAdminQuestion(req.params.id, req.body);
    res.success(data);
  } catch (error) {
    next(error);
  }
}

export async function deleteAdminQuestionHandler(req, res, next) {
  try {
    const data = await deleteAdminQuestion(req.params.id);
    res.success(data);
  } catch (error) {
    next(error);
  }
}

export async function toggleAdminQuestionHandler(req, res, next) {
  try {
    const data = await toggleAdminQuestion(req.params.id);
    res.success(data);
  } catch (error) {
    next(error);
  }
}
