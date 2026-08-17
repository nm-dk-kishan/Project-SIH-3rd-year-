import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { AppError } from '../utils/appError.js';
import { successResponse } from '../utils/apiResponse.js';
import { env } from '../config/env.js';
import { protect, type AuthenticatedRequest } from '../middleware/authMiddleware.js';

const router = Router();

const generateToken = (user: { id: string; email: string; role: string }) =>
  jwt.sign({ id: user.id, email: user.email, role: user.role }, env.jwtAccessSecret, {
    expiresIn: '7d',
  });

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role = 'patient', phone, city } = req.body;

    if (!name || !email || !password) {
      throw new AppError('Name, email and password are required.', 400);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError('User already exists.', 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      city,
    });

    const token = generateToken({ id: String(user._id), email: user.email, role: user.role });

    res.status(201).json(
      successResponse(
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          token,
        },
        'User registered successfully',
      ),
    );
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new AppError('Email and password are required.', 400);
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new AppError('Invalid email or password.', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password || '');
    if (!isMatch) {
      throw new AppError('Invalid email or password.', 401);
    }

    const token = generateToken({ id: String(user._id), email: user.email, role: user.role });

    res.json(
      successResponse(
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          token,
        },
        'Login successful',
      ),
    );
  } catch (error) {
    next(error);
  }
});

router.get('/me', protect, async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await User.findById(req.user?.id).select('-password');

    if (!user) {
      throw new AppError('User not found.', 404);
    }

    res.json(successResponse({ user }, 'Profile loaded'));
  } catch (error) {
    next(error);
  }
});

router.post('/logout', protect, (_req, res) => {
  res.json(successResponse(null, 'Logged out successfully'));
});

export default router;
