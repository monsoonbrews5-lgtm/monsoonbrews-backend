import {
  registerAdmin,
  loginAdmin,
  refreshAdminToken,
  logoutAdmin
} from "../services/admin.service.js";
import { config } from "../config/index.js";
import { asyncHandler, sendSuccess, sendCreated, sendError } from "../utils/index.js";

export const register = asyncHandler(async (req, res) => {
  const result = await registerAdmin(req.validated);

  // SECURITY: Set refresh token in HttpOnly cookie (not in JSON body)
  if (result.tokens?.refresh_token) {
    res.cookie("adminRefreshToken", result.tokens.refresh_token, {
      httpOnly: config.cookie.httpOnly,
      secure: config.cookie.secure,
      sameSite: config.cookie.sameSite,
      maxAge: config.cookie.maxAge
    });
  }

  // Remove refresh token from JSON response for security
  const { refresh_token, ...tokensWithoutRefresh } = result.tokens || {};

  return sendCreated(res, {
    ...result,
    tokens: tokensWithoutRefresh
  }, "Admin registered successfully");
});

export const login = asyncHandler(async (req, res) => {
  const result = await loginAdmin(req.validated);

  // SECURITY: Set refresh token in HttpOnly cookie (not in JSON body)
  if (result.tokens?.refresh_token) {
    res.cookie("adminRefreshToken", result.tokens.refresh_token, {
      httpOnly: config.cookie.httpOnly,
      secure: config.cookie.secure,
      sameSite: config.cookie.sameSite,
      maxAge: config.cookie.maxAge
    });
  }

  // Remove refresh token from JSON response for security
  const { refresh_token, ...tokensWithoutRefresh } = result.tokens || {};

  return sendSuccess(res, {
    admin: result.admin,
    tokens: tokensWithoutRefresh
  }, "Login successful");
});

export const refresh = asyncHandler(async (req, res) => {
  // SECURITY: Read refresh token from HttpOnly cookie (not from body)
  const refreshToken = req.cookies?.adminRefreshToken || req.body?.refresh_token;

  if (!refreshToken) {
    return sendError(res, "Refresh token is required", 401);
  }

  const result = await refreshAdminToken(refreshToken);

  // If refresh token rotation occurred, set new refresh token in cookie
  if (result.refresh_token) {
    res.cookie("adminRefreshToken", result.refresh_token, {
      httpOnly: config.cookie.httpOnly,
      secure: config.cookie.secure,
      sameSite: config.cookie.sameSite,
      maxAge: config.cookie.maxAge
    });
  }

  // Remove refresh token from JSON response if present
  const { refresh_token, ...tokensWithoutRefresh } = result;

  return sendSuccess(res, tokensWithoutRefresh);
});

export const logout = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.adminRefreshToken || req.body?.refresh_token;

  if (refreshToken) {
    await logoutAdmin(refreshToken);
  }

  res.clearCookie("adminRefreshToken", {
    httpOnly: config.cookie.httpOnly,
    secure: config.cookie.secure,
    sameSite: config.cookie.sameSite
  });

  return sendSuccess(res, null, "Logged out");
});

