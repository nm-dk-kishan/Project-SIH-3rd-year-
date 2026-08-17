import { Router } from 'express';
import { successResponse } from '../utils/apiResponse.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', protect, async (_req, res) => {
  const donors = [
    {
      id: '1',
      name: 'Rahul Kumar',
      bloodGroup: 'A+',
      city: 'Patna',
      distance: '2.4 km away',
      availability: 'Available',
      age: 24,
      lastDonation: '2024-11-10',
      gender: 'Male',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      bloodGroup: 'A+',
      city: 'Gaya',
      distance: '3.8 km away',
      availability: 'Available',
      age: 22,
      lastDonation: '2024-12-01',
      gender: 'Female',
    },
    {
      id: '3',
      name: 'Amit Verma',
      bloodGroup: 'A+',
      city: 'Muzaffarpur',
      distance: '5.1 km away',
      availability: 'Available',
      age: 26,
      lastDonation: '2024-10-20',
      gender: 'Male',
    },
    {
      id: '4',
      name: 'Neha Singh',
      bloodGroup: 'A+',
      city: 'Bhagalpur',
      distance: '6.7 km away',
      availability: 'Available',
      age: 23,
      lastDonation: '2024-12-08',
      gender: 'Female',
    },
  ];

  res.json(successResponse(donors, 'Donors fetched successfully'));
});

export default router;
