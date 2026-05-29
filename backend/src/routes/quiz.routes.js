import { Router } from 'express';
import {
  listCategories,
  startQuizHandler,
  submitQuizHandler,
} from '../controllers/quiz.controller.js';
import authenticate from '../middleware/auth.js';
import { submitLimiter } from '../middleware/rateLimiters.js';
import validateRequest from '../middleware/validateRequest.js';
import {
  startQuizValidation,
  submitQuizValidation,
} from '../validators/quiz.validators.js';

const router = Router();

router.use(authenticate);

router.get('/categories', listCategories);
router.post('/start', startQuizValidation, validateRequest, startQuizHandler);
router.post('/submit', submitLimiter, submitQuizValidation, validateRequest, submitQuizHandler);

export default router;
