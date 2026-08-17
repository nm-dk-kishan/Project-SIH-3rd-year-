import { Router } from 'express';
import User from '../models/User.js';
import { AppError } from '../utils/appError.js';
import { successResponse } from '../utils/apiResponse.js';
import { authorize, protect, type AuthenticatedRequest } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', protect, authorize('admin'), async (_req, res, next) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(successResponse(users, 'Users fetched successfully'));
  } catch (error) {
    next(error);
  }
});

router.get('/me', protect, async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await User.findById(req.user?.id).select('-password');
    if (!user) throw new AppError('User not found', 404);
    res.json(successResponse({ user }, 'User fetched successfully'));
  } catch (error) {
    next(error);
  }
});

export default router;
