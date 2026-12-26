
import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import RefreshToken from "../models/RefreshToken";

export interface AuthenticatedRequest extends Request {
  userId?: string;
  sessionId?: string;
}

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
      return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Invalid authentication token",
      });
      return;
    }

    const payload = verifyAccessToken(token);

    // Verify that the login session is still active.
    const activeSession = await RefreshToken.exists({
      userId: payload.userId,
      familyId: payload.sessionId,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!activeSession) {
      res.status(401).json({
        success: false,
        message: "Your session has expired or been revoked",
      });
      return;
    }

    req.userId = payload.userId;
    req.sessionId = payload.sessionId;

    next();
  } catch {
    res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};
