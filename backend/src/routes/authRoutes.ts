import { Router } from "express";

import {
  register,
  login,
  getCurrentUser,
  refreshAccessToken,
  logout,
} from "../controllers/authController";

import { validateRequest } from "../middleware/validateRequest";

import {
  registerSchema,
  loginSchema,
} from "../validators/authValidator";

import { authenticate } from "../middleware/authMiddleware";

import {
  loginLimiter,
  registerLimiter,
  refreshLimiter,
} from "../middleware/rateLimitMiddleware";

const router = Router();

// 1. Public authentication routes

// POST /api/v1/auth/register
router.post(
  "/register",
  registerLimiter,
  validateRequest(registerSchema),
  register
);

// POST /api/v1/auth/login
router.post(
  "/login",
  loginLimiter,
  validateRequest(loginSchema),
  login
);

// 2.  Protected authentication routes

// GET /api/v1/auth/me
router.get("/me", authenticate, getCurrentUser);

// POST /api/v1/auth/refresh
router.post("/refresh", refreshAccessToken);

// POST /api/v1/auth/logout
router.post("/logout", logout);

// POST /api/v1/auth/refresh
router.post("/refresh", refreshLimiter, refreshAccessToken);


export default router;
