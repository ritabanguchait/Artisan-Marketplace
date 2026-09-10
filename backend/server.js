import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ==========================================
// Standard Middleware Setup
// ==========================================

// Enable CORS so the React frontend (running on a different port) can make API requests
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
};
app.use(cors(corsOptions));

// Built-in middleware to parse incoming JSON request bodies (req.body)
app.use(express.json());

// Built-in middleware to parse incoming URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// ==========================================
// Base Health & Diagnostic Routes
// ==========================================

app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Artisan Marketplace API',
    version: '1.0.0',
    documentation: '/api/docs',
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// ==========================================
// Application Resource Routes
// ==========================================

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/dashboard', dashboardRoutes);

// ==========================================
// Error Handling Middleware
// ==========================================

// Catch 404 for unhandled routes
app.use(notFound);

// Central error handler
app.use(errorHandler);

// ==========================================
// Server Listener
// ==========================================

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 Artisan Marketplace Server Running`);
  console.log(`📡 Port: ${PORT}`);
  console.log(`🌐 Mode: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API URL: http://localhost:${PORT}/api`);
  console.log(`=========================================`);
});

export default app;
