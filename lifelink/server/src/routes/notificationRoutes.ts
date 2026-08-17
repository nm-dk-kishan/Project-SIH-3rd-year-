import { Router } from 'express';
import { successResponse } from '../utils/apiResponse.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

const notifications = [
  { id: 'n-1', title: 'New donor match', message: 'A donor is available for O+ request near Patna', read: false },
  { id: 'n-2', title: 'Request updated', message: 'Your blood request is now being matched', read: true },
  { id: 'n-3', title: 'Hospital update', message: 'City Hospital accepted your emergency request', read: false },
];

router.get('/', protect, async (_req, res) => {
  res.json(successResponse(notifications, 'Notifications fetched successfully'));
});

export default router;
