import { Router } from "express";

import {
  register,
  login,
  getCurrentUser,
} from "../controllers/authController";

import { validateRequest } from "../middleware/validateRequest";

import {
  registerSchema,
  loginSchema,
} from "../validators/authValidator";

import { authenticate } from "../middleware/authMiddleware";

const router = Router();

// POST /api/v1/auth/register
router.post(
  "/register",
  validateRequest(registerSchema),
  register
);

// POST /api/v1/auth/login
router.post(
  "/login",
  validateRequest(loginSchema),
  login
);

// GET /api/v1/auth/me
router.get("/me", authenticate, getCurrentUser);

export default router;
