import { Router } from 'express';
import { successResponse } from '../utils/apiResponse.js';
import { AppError } from '../utils/appError.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

const demoRequests = [
  {
    id: 'req-1',
    patientName: 'Ria Singh',
    bloodGroup: 'O+',
    units: 2,
    hospital: 'City Hospital',
    location: 'Patna',
    urgency: 'High',
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'req-2',
    patientName: 'Ankit Kumar',
    bloodGroup: 'A-',
    units: 3,
    hospital: 'Apollo Care',
    location: 'Patna',
    urgency: 'Critical',
    status: 'MATCHING',
    createdAt: new Date().toISOString(),
  },
];

router.get('/', protect, async (_req, res) => {
  res.json(successResponse(demoRequests, 'Blood requests fetched successfully'));
});

router.post('/', protect, async (req, res, next) => {
  try {
    const { patientName, bloodGroup, units, hospital, location, urgency } = req.body;

    if (!patientName || !bloodGroup || !units || !hospital || !location) {
      throw new AppError('Missing required request fields.', 400);
    }

    const newRequest = {
      id: `req-${Date.now()}`,
      patientName,
      bloodGroup,
      units,
      hospital,
      location,
      urgency: urgency || 'Normal',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    res.status(201).json(successResponse(newRequest, 'Blood request created successfully'));
  } catch (error) {
    next(error);
  }
});

export default router;
