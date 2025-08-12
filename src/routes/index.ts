import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';

const router = express.Router();

router.use('/api/v1', apiRoutes);
router.use('/auth', authRoutes);

export default router;
