import { Router } from 'express';
import { listLeaderboard } from '../controllers/score.controller.js';
import authenticate from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', listLeaderboard);

export default router;
