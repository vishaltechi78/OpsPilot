import api from "@/lib/axios";

import type {
  ApiResponse,
  AuthData,
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
  RefreshResponse,
  ApiMessageResponse
} from "../types/auth.types";

// Register
export const registerApi = async (
  credentials: RegisterCredentials
) => {
  const response = await api.post<ApiResponse<AuthData>>(
    "/auth/register",
    credentials
  );

  return response.data;
};

// Login
export const loginApi = async (
  credentials: LoginCredentials
) => {
  const response = await api.post<ApiResponse<AuthData>>(
    "/auth/login",
    credentials
  );

  return response.data;
};

// Get current user
export const getCurrentUserApi = async (
  accessToken: string
) => {
  const response = await api.get<ApiResponse<AuthUser>>(
    "/auth/me",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data;
};

// Refresh access token
export const refreshAccessTokenApi = async () => {
  const response = await api.post<ApiResponse<RefreshResponse>>(
    "/auth/refresh"
  );

  return response.data;
};

// Logout
export const logoutApi = async () => {
  const response = await api.post<ApiMessageResponse>(
    "/auth/logout"
  );

  return response.data;
};