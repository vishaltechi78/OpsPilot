import bcrypt from "bcrypt";
import User from "../models/User";
import { generateAccessToken } from "../utils/jwt";
import {
  RegisterInput,
  LoginInput,
} from "../validators/authValidator";
import { createRefreshSession } from "./refreshTokenService";

const SALT_ROUNDS = 12;

export const registerUser = async (input: RegisterInput) => {
  const existingUser = await User.findOne({
    email: input.email,
  });

  if (existingUser) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const hashedPassword = await bcrypt.hash(
    input.password,
    SALT_ROUNDS
  );

  const user = await User.create({
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    password: hashedPassword,
  });

  const refreshSession = await createRefreshSession(
    user._id.toString()
  );

  const accessToken = generateAccessToken({
    userId: user._id.toString(),
    sessionId: refreshSession.sessionId,
  });

  return {
    user: {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isEmailVerified: user.isEmailVerified,
      status: user.status,
    },
    accessToken,
    refreshToken: refreshSession.refreshToken,
  };
};

export const loginUser = async (input: LoginInput) => {
  const user = await User.findOne({
    email: input.email,
  }).select("+password");

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  if (user.status !== "active") {
    throw new Error("ACCOUNT_INACTIVE");
  }

  const isPasswordValid = await bcrypt.compare(
    input.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("INVALID_CREDENTIALS");
  }

  user.lastLoginAt = new Date();
  await user.save();

  const refreshSession = await createRefreshSession(
    user._id.toString()
  );

  const accessToken = generateAccessToken({
    userId: user._id.toString(),
    sessionId: refreshSession.sessionId,
  });

  return {
    user: {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isEmailVerified: user.isEmailVerified,
      status: user.status,
    },
    accessToken,
    refreshToken: refreshSession.refreshToken,
  };
};
