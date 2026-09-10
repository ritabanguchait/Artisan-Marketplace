import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Protect middleware: Verifies JWT token from Authorization header
 * Attaches the authenticated user document to req.user (excluding password)
 */
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token from "Bearer <token>" string
      token = req.headers.authorization.split(' ')[1];

      // Verify token signature against JWT_SECRET
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'artisan_jwt_super_secret_key_change_in_production_2026'
      );

      // Find user by decoded ID, omitting password hash
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        res.status(401);
        throw new Error('User account no longer exists');
      }

      return next();
    } catch (error) {
      res.status(401);
      if (error.name === 'TokenExpiredError') {
        throw new Error('Token has expired. Please log in again');
      }
      throw new Error('Not authorized, token validation failed');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no Bearer token provided');
  }
};

/**
 * Admin middleware: Ensures authenticated user has role === 'admin'
 * Must be executed AFTER protect middleware
 */
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  } else {
    res.status(403);
    throw new Error('Forbidden: Admin access privileges required');
  }
};
