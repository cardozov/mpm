import { Router } from 'express';
import { sendSuccess } from '../utils/response';

const router = Router();

// Health check route
router.get('/health', (req, res) => {
  sendSuccess(res, { status: 'ok' });
});

export default router;
