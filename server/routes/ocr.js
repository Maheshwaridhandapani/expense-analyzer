import express from 'express';
import { scanReceipt } from '../controllers/ocrController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/upload', protect, upload.single('receipt'), scanReceipt);

export default router;
