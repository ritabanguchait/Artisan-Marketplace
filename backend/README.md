# Artisan Marketplace — Backend API

RESTful API backend for the Artisan Marketplace e-commerce platform built with Node.js, Express.js, and MongoDB.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT) + bcryptjs
- **Security & Utilities**: CORS, dotenv

## Directory Structure
```text
backend/
├── config/         # Database and third-party configurations
├── controllers/    # Request handling & business logic
├── middleware/     # Auth, admin, validation & error handling middleware
├── models/         # Mongoose schemas & database models
├── routes/         # Express route definitions
├── services/       # Reusable service layer logic
├── utils/          # Token generation, helpers, seed data
├── server.js       # Main server entrypoint
└── .env            # Environment configuration (git ignored)
```

## Setup & Running
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Start production server:
   ```bash
   npm start
   ```

## Base Endpoints
- `GET /api`: Welcome message and API status
- `GET /api/health`: Healthcheck endpoint with timestamp and environment
