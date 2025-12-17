import express from 'express';
import { createOrder, getOrders } from '../controllers/orderController.js';
import { authenticate, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authenticate, authorizeRoles('admin'), getOrders);
router.post('/', authenticate, createOrder);

export default router;
