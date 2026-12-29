import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import {
  loginApi,
  registerApi,
  logoutApi,
  refreshAccessTokenApi,
  getCurrentUserApi,
} from "../api/authApi";

import type {
  AuthData,
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
} from "../types/auth.types";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  error: null,
};

// Extract backend error messages
const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      "Something went wrong. Please try again."
    );
  }

  return "Something went wrong. Please try again.";
};

// Login
export const login = createAsyncThunk<
  AuthData,
  LoginCredentials,
  { rejectValue: string }
>(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await loginApi(credentials);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Register
export const register = createAsyncThunk<
  AuthData,
  RegisterCredentials,
  { rejectValue: string }
>(
  "auth/register",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await registerApi(credentials);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Restore session after browser refresh
export const restoreSession = createAsyncThunk<
  AuthData,
  void,
  { rejectValue: string }
>(
  "auth/restoreSession",
  async (_, { rejectWithValue }) => {
    try {
      const refreshResponse = await refreshAccessTokenApi();

      const accessToken = refreshResponse.data.accessToken;

      const userResponse = await getCurrentUserApi(accessToken);

      return {
        accessToken,
        user: userResponse.data,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Logout
export const logout = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await logoutApi();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Redux slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isInitialized = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed";
      })

      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isInitialized = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Registration failed";
      })

      // Restore session
      .addCase(restoreSession.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isInitialized = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.isLoading = false;
        state.isInitialized = true;
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
      })

      // Logout
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, () => {
        return {
          ...initialState,
          isInitialized: true,
        };
      })
      .addCase(logout.rejected, () => {
        // Clear local authentication even if the API request fails.
        return {
          ...initialState,
          isInitialized: true,
        };
      });
  },
});

export const { clearAuth, clearAuthError } = authSlice.actions;

export default authSlice.reducer;