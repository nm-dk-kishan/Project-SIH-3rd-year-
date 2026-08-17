import { Router } from 'express';
import { successResponse } from '../utils/apiResponse.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/dashboard', protect, authorize('admin'), async (_req, res) => {
  const stats = {
    totalUsers: 482,
    totalDonors: 146,
    activeRequests: 28,
    emergencyRequests: 11,
    hospitals: 18,
    bloodBanks: 7,
    successfulConnections: 720,
  };

  res.json(successResponse(stats, 'Admin dashboard data fetched successfully'));
});

export default router;
