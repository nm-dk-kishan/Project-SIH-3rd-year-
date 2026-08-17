import { Router } from 'express';
import { successResponse } from '../utils/apiResponse.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

const inventory = [
  { bloodGroup: 'A+', units: 22, status: 'Healthy', expiry: '2026-08-28' },
  { bloodGroup: 'O+', units: 12, status: 'Low', expiry: '2026-08-24' },
  { bloodGroup: 'B+', units: 18, status: 'Healthy', expiry: '2026-08-30' },
  { bloodGroup: 'AB+', units: 5, status: 'Critical', expiry: '2026-08-21' },
];

router.get('/', protect, async (_req, res) => {
  res.json(successResponse(inventory, 'Inventory fetched successfully'));
});

export default router;
