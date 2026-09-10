import express from 'express';
import {
  getUsers,
  getUserById,
  updateUserRole,
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// All user management routes require admin privileges
router.use(protect);
router.use(admin);

router.route('/')
  .get(getUsers);

router.route('/:id')
  .get(getUserById);

router.route('/:id/role')
  .put(updateUserRole);

export default router;
