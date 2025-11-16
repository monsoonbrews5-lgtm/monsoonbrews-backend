import {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  constants,
  ConflictError,
  UnauthorizedError,
  NotFoundError
} from "../utils/index.js";
import { Admin } from "../models/index.js";
import { redisClient, config } from "../config/index.js";

export const registerAdmin = async (data) => {
  const { name, email, password, role = "staff" } = data;

  const existing = await Admin.findOne({ where: { email } });
  if (existing) {
    throw new ConflictError("Email already registered");
  }

  const hashedPassword = await hashPassword(password);

  const admin = await Admin.create({
    name,
    email,
    password_hash: hashedPassword,
    role,
    is_active: true
  });

  const accessToken = generateAccessToken({
    id: admin.id,
    email: admin.email,
    role: admin.role
  });
  const refreshToken = generateRefreshToken({
    id: admin.id,
    email: admin.email,
    role: admin.role
  });

  await redisClient.setEx(
    `${constants.REFRESH_ACCCESS_TOKEN_KEY}:admin:${admin.id}`,
    config.jwt.refreshTTL,
    refreshToken
  );

  return {
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      is_active: admin.is_active
    },
    tokens: { access_token: accessToken, refresh_token: refreshToken }
  };
};

export const loginAdmin = async (data) => {
  const { email, password } = data;

  // check if admin exists and if not then Admin not found and if exists but invalid then Invalid email or password 

  const admin = await Admin.findOne({ where: { email } });

  if (!admin) {
    throw new UnauthorizedError("Admin not found");
  }


  const isMatch = await comparePassword(password, admin.password_hash);
  if (!isMatch) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const accessToken = generateAccessToken({
    id: admin.id,
    email: admin.email,
    role: admin.role
  });
  const refreshToken = generateRefreshToken({
    id: admin.id,
    email: admin.email,
    role: admin.role
  });

  await redisClient.setEx(
    `${constants.REFRESH_ACCCESS_TOKEN_KEY}:admin:${admin.id}`,
    config.jwt.refreshTTL,
    refreshToken
  );

  return {
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      is_active: admin.is_active
    },
    tokens: { access_token: accessToken, refresh_token: refreshToken }
  };
};

export const refreshAdminToken = async (refreshToken) => {
  if (!refreshToken) {
    throw new UnauthorizedError("Missing refresh token");
  }

  // Verify refresh token signature
  const payload = verifyRefreshToken(refreshToken);
  if (!payload || !payload.id) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  // SECURITY: Check if refresh token exists in Redis allow-list
  const stored = await redisClient.get(
    `${constants.REFRESH_ACCCESS_TOKEN_KEY}:admin:${payload.id}`
  );
  if (!stored || stored !== refreshToken) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  const admin = await Admin.findByPk(payload.id);
  if (!admin) {
    throw new NotFoundError("Admin");
  }

  if (!admin.is_active) {
    throw new UnauthorizedError("Admin account is inactive");
  }

  // Generate new access token
  const newAccess = generateAccessToken({
    id: admin.id,
    email: admin.email,
    role: admin.role
  });

  // SECURITY BEST PRACTICE: Refresh Token Rotation
  // Invalidate old refresh token and generate a new one
  await redisClient.del(`${constants.REFRESH_ACCCESS_TOKEN_KEY}:admin:${payload.id}`);

  const newRefresh = generateRefreshToken({
    id: admin.id,
    email: admin.email,
    role: admin.role
  });
  await redisClient.setEx(
    `${constants.REFRESH_ACCCESS_TOKEN_KEY}:admin:${admin.id}`,
    config.jwt.refreshTTL,
    newRefresh
  );

  return {
    access_token: newAccess,
    refresh_token: newRefresh // New refresh token for rotation
  };
};

export const logoutAdmin = async (refreshToken) => {
  if (!refreshToken) return;

  try {
    const payload = verifyRefreshToken(refreshToken);
    if (payload && payload.id) {
      await redisClient.del(`${constants.REFRESH_ACCCESS_TOKEN_KEY}:admin:${payload.id}`);
    }
  } catch (err) {
    // Token might be invalid, but we still want to allow logout
    console.log("Logout: Token verification failed", err.message);
  }
};

