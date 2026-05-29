import { Router } from 'express';
import {
  bulkImportAdminQuestionsHandler,
  createAdminQuestionHandler,
  deleteAdminQuestionHandler,
  listAdminQuestionsHandler,
  pingAdmin,
  toggleAdminQuestionHandler,
  updateAdminQuestionHandler,
} from '../controllers/admin.controller.js';
import authenticate, { requireAdmin } from '../middleware/auth.js';
import validateRequest from '../middleware/validateRequest.js';
import {
  deleteAdminQuestionValidation,
  createAdminQuestionValidation,
  bulkImportAdminQuestionsValidation,
  listAdminQuestionsValidation,
  toggleAdminQuestionValidation,
  updateAdminQuestionValidation,
} from '../validators/admin.validators.js';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/ping', pingAdmin);
router.get('/questions', listAdminQuestionsValidation, validateRequest, listAdminQuestionsHandler);
router.post('/questions', createAdminQuestionValidation, validateRequest, createAdminQuestionHandler);
router.post(
  '/questions/import',
  bulkImportAdminQuestionsValidation,
  validateRequest,
  bulkImportAdminQuestionsHandler,
);
router.put('/questions/:id', updateAdminQuestionValidation, validateRequest, updateAdminQuestionHandler);
router.delete('/questions/:id', deleteAdminQuestionValidation, validateRequest, deleteAdminQuestionHandler);
router.patch(
  '/questions/:id/toggle',
  toggleAdminQuestionValidation,
  validateRequest,
  toggleAdminQuestionHandler,
);

export default router;
