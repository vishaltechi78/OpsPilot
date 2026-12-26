
import jwt, { SignOptions } from "jsonwebtoken";

const getAccessSecret = (): string => {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET is not defined");
  }

  return secret;
};

export interface AccessTokenPayload {
  userId: string;
  sessionId: string;
}

export const generateAccessToken = (
  payload: AccessTokenPayload
): string => {
  const expiresIn = (
    process.env.JWT_ACCESS_EXPIRES_IN || "15m"
  ) as SignOptions["expiresIn"];

  return jwt.sign(payload, getAccessSecret(), {
    expiresIn,
    issuer: "opspilot-api",
    audience: "opspilot-client",
  });
};

export const verifyAccessToken = (
  token: string
): AccessTokenPayload => {
  const decoded = jwt.verify(token, getAccessSecret(), {
    issuer: "opspilot-api",
    audience: "opspilot-client",
  });

  if (
    typeof decoded === "string" ||
    typeof decoded.userId !== "string" ||
    typeof decoded.sessionId !== "string"
  ) {
    throw new Error("Invalid access token payload");
  }

  return {
    userId: decoded.userId,
    sessionId: decoded.sessionId,
  };
};
