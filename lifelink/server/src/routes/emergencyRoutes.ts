import { Router } from 'express';
import { successResponse } from '../utils/apiResponse.js';
import { AppError } from '../utils/appError.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

const emergencyRequests = [
  {
    id: 'em-1',
    patientName: 'Nisha Verma',
    bloodGroup: 'B+',
    urgency: 'Critical',
    responseCount: 5,
    status: 'ACTIVE',
    location: 'Patna',
  },
];

router.get('/', protect, async (_req, res) => {
  res.json(successResponse(emergencyRequests, 'Emergency requests fetched successfully'));
});

router.post('/', protect, async (req, res, next) => {
  try {
    const { patientName, bloodGroup, location } = req.body;

    if (!patientName || !bloodGroup || !location) {
      throw new AppError('Patient name, blood group and location are required.', 400);
    }

    const newEmergencyRequest = {
      id: `em-${Date.now()}`,
      patientName,
      bloodGroup,
      urgency: 'Critical',
      responseCount: 0,
      status: 'ACTIVE',
      location,
    };

    res.status(201).json(successResponse(newEmergencyRequest, 'Emergency request created successfully'));
  } catch (error) {
    next(error);
  }
});

export default router;
