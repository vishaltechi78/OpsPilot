import { Request, Response, NextFunction } from "express";
import {
  registerUser,
  loginUser,
} from "../services/authService";
import User from "../models/User";
import { AuthenticatedRequest } from "../middleware/authMiddleware";
import { refreshCookieOptions } from "../config/cookie";
import { rotateRefreshSession, revokeRefreshSession } from "../services/refreshTokenService";


export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await registerUser(req.body);

    const { refreshToken, ...responseData } = result;

    res.cookie(
      "refreshToken",
      refreshToken,
      refreshCookieOptions
    );

    res.status(201).json({
      success: true,
      message: "Account registered successfully",
      data: responseData,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_ALREADY_EXISTS") {
      res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
      return;
    }

    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await loginUser(req.body);

    const { refreshToken, ...responseData } = result;

    res.cookie(
      "refreshToken",
      refreshToken,
      refreshCookieOptions
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: responseData,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CREDENTIALS") {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    if (error instanceof Error && error.message === "ACCOUNT_INACTIVE") {
      res.status(403).json({
        success: false,
        message: "Your account is not active",
      });
      return;
    }

    next(error);
  }
};

export const getCurrentUser = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const user = await User.findById(req.userId).select(
      "-password"
    );

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
      return;
    }

    if (user.status !== "active") {
      res.status(403).json({
        success: false,
        message: "Your account is not active",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "User profile retrieved successfully",
      data: {
        id: user._id.toString(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar,
        phone: user.phone,
        isEmailVerified: user.isEmailVerified,
        status: user.status,
        lastLoginAt: user.lastLoginAt,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const refreshAccessToken = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      res.status(401).json({
        success: false,
        message: "Refresh token is required",
      });
      return;
    }

    const result = await rotateRefreshSession(refreshToken);

    res.cookie(
      "refreshToken",
      result.refreshToken,
      refreshCookieOptions
    );

    res.status(200).json({
      success: true,
      message: "Access token refreshed successfully",
      data: {
        accessToken: result.accessToken,
      },
    });
  } catch (error) {
    const { maxAge: _maxAge, ...clearCookieOptions } =
      refreshCookieOptions;

    if (error instanceof Error) {
      if (
        error.message === "INVALID_REFRESH_TOKEN" ||
        error.message === "REFRESH_TOKEN_REUSE_DETECTED"
      ) {
        res.clearCookie("refreshToken", clearCookieOptions);

        res.status(401).json({
          success: false,
          message: "Invalid or expired refresh token",
        });
        return;
      }

      if (error.message === "ACCOUNT_INACTIVE") {
        res.clearCookie("refreshToken", clearCookieOptions);

        res.status(403).json({
          success: false,
          message: "Your account is not active",
        });
        return;
      }
    }

    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
      await revokeRefreshSession(refreshToken);
    }

    const { maxAge: _maxAge, ...clearCookieOptions } =
      refreshCookieOptions;

    res.clearCookie("refreshToken", clearCookieOptions);

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};