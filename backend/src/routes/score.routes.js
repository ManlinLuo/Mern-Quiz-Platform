import { Router } from 'express';
import { listMyScores } from '../controllers/score.controller.js';
import authenticate from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/me', listMyScores);

export default router;
