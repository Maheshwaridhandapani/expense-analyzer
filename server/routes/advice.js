import express from 'express';
import { getAdvice } from '../controllers/adviceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAdvice);

export default router;
