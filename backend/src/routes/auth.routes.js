import { Router } from 'express';
import { getMe, login, register } from '../controllers/auth.controller.js';
import authenticate from '../middleware/auth.js';
import { loginLimiter } from '../middleware/rateLimiters.js';
import validateRequest from '../middleware/validateRequest.js';
import {
  loginValidation,
  registerValidation,
} from '../validators/auth.validators.js';

const router = Router();

router.post('/register', registerValidation, validateRequest, register);
router.post('/login', loginLimiter, loginValidation, validateRequest, login);
router.get('/me', authenticate, getMe);

export default router;
