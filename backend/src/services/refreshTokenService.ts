
import mongoose from "mongoose";
import RefreshToken from "../models/RefreshToken";
import User from "../models/User";
import { generateAccessToken } from "../utils/jwt";
import {
  generateRefreshToken,
  hashRefreshToken,
  generateTokenFamilyId,
  getRefreshTokenExpiry,
} from "../utils/refreshToken";

interface RefreshSessionResult {
  refreshToken: string;
  sessionId: string;
}

export const createRefreshSession = async (
  userId: string
): Promise<RefreshSessionResult> => {
  const refreshToken = generateRefreshToken();
  const tokenHash = hashRefreshToken(refreshToken);
  const sessionId = generateTokenFamilyId();

  await RefreshToken.create({
    userId,
    tokenHash,
    familyId: sessionId,
    expiresAt: getRefreshTokenExpiry(),
  });

  return {
    refreshToken,
    sessionId,
  };
};

interface RotateRefreshSessionResult {
  accessToken: string;
  refreshToken: string;
}

export const rotateRefreshSession = async (
  rawRefreshToken: string
): Promise<RotateRefreshSessionResult> => {
  const tokenHash = hashRefreshToken(rawRefreshToken);
  const session = await mongoose.startSession();

  let reuseDetected = false;
  let accountInactive = false;
  let result: RotateRefreshSessionResult | null = null;

  try {
    await session.withTransaction(async () => {
      reuseDetected = false;
      accountInactive = false;
      result = null;

      const existingToken = await RefreshToken.findOne({
        tokenHash,
      })
        .select("+tokenHash")
        .session(session);

      if (!existingToken) {
        throw new Error("INVALID_REFRESH_TOKEN");
      }

      const now = new Date();

      // A previously used token indicates possible token reuse.
      if (existingToken.usedAt) {
        await RefreshToken.updateMany(
          {
            familyId: existingToken.familyId,
            userId: existingToken.userId,
            revokedAt: null,
          },
          { $set: { revokedAt: now } },
          { session }
        );

        reuseDetected = true;
        return;
      }

      if (
        existingToken.revokedAt ||
        existingToken.expiresAt <= now
      ) {
        throw new Error("INVALID_REFRESH_TOKEN");
      }

      const user = await User.findById(existingToken.userId).session(session);

      if (!user || user.status !== "active") {
        await RefreshToken.updateMany(
          {
            familyId: existingToken.familyId,
            userId: existingToken.userId,
            revokedAt: null,
          },
          { $set: { revokedAt: now } },
          { session }
        );

        accountInactive = true;
        return;
      }

      // Atomically claim the old token.
      const claimedToken = await RefreshToken.findOneAndUpdate(
        {
          _id: existingToken._id,
          usedAt: null,
          revokedAt: null,
          expiresAt: { $gt: now },
        },
        {
          $set: { usedAt: now },
        },
        {
          new: true,
          session,
        }
      );

      if (!claimedToken) {
        await RefreshToken.updateMany(
          {
            familyId: existingToken.familyId,
            userId: existingToken.userId,
            revokedAt: null,
          },
          { $set: { revokedAt: now } },
          { session }
        );

        reuseDetected = true;
        return;
      }

      const newRefreshToken = generateRefreshToken();

      const [replacementToken] = await RefreshToken.create(
        [
          {
            userId: existingToken.userId,
            tokenHash: hashRefreshToken(newRefreshToken),
            familyId: existingToken.familyId,
            expiresAt: getRefreshTokenExpiry(),
          },
        ],
        { session }
      );

      await RefreshToken.updateOne(
        { _id: existingToken._id },
        {
          $set: {
            replacedByTokenId: replacementToken._id,
          },
        },
        { session }
      );

      result = {
        accessToken: generateAccessToken({
          userId: user._id.toString(),
          sessionId: existingToken.familyId,
        }),
        refreshToken: newRefreshToken,
      };
    });

    if (reuseDetected) {
      throw new Error("REFRESH_TOKEN_REUSE_DETECTED");
    }

    if (accountInactive) {
      throw new Error("ACCOUNT_INACTIVE");
    }

    if (!result) {
      throw new Error("INVALID_REFRESH_TOKEN");
    }

    return result;
  } finally {
    await session.endSession();
  }
};

export const revokeRefreshSession = async (
  rawRefreshToken: string
): Promise<void> => {
  const tokenHash = hashRefreshToken(rawRefreshToken);

  const existingToken = await RefreshToken.findOne({
    tokenHash,
  });

  // Logout should remain successful even if the token is unknown.
  if (!existingToken) {
    return;
  }

  await RefreshToken.updateMany(
    {
      familyId: existingToken.familyId,
      userId: existingToken.userId,
      revokedAt: null,
    },
    {
      $set: {
        revokedAt: new Date(),
      },
    }
  );
};