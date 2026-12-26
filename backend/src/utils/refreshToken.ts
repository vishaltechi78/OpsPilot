import { createHash, randomBytes, randomUUID } from "node:crypto";

// Generate a cryptographically secure refresh token.
export const generateRefreshToken = (): string => {
  return randomBytes(64).toString("base64url");
};

// Hash the refresh token before storing it in MongoDB.
export const hashRefreshToken = (token: string): string => {
  return createHash("sha256").update(token).digest("hex");
};

// Generate a unique ID for a refresh-token family.
export const generateTokenFamilyId = (): string => {
  return randomUUID();
};

// Refresh-token lifetime: 7 days.
export const getRefreshTokenExpiry = (): Date => {
  const expiry = new Date();

  expiry.setDate(expiry.getDate() + 7);

  return expiry;
};
