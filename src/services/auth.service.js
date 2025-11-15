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
import { User, Customer } from "../models/index.js";
import { sequelize, redisClient, config } from "../config/index.js";

export const registerUser = async (data) => {
  const { name, email, password, customer_type, business_name, vat_number } = data;

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    throw new ConflictError("Email already registered");
  }

  const hashedPassword = await hashPassword(password);

  return await sequelize.transaction(async (t) => {
    let customerName = customer_type === "business" ? business_name : name;

    const customer = await Customer.create(
      {
        name: customerName,
        customer_type,
        vat_number: vat_number || null,
        billing_email: email
      },
      { transaction: t }
    );

    const user = await User.create(
      {
        name,
        email,
        password_hash: hashedPassword,
        role: "customer",
        customer_id: customer.id
      },
      { transaction: t }
    );

    const accessToken = generateAccessToken({ id: user.id, email: user.email, role: user.role });
    const refreshToken = generateRefreshToken({ id: user.id, email: user.email, role: user.role });

    await redisClient.setEx(
      `${constants.REFRESH_ACCCESS_TOKEN_KEY}:${user.id}`,
      config.jwt.refreshTTL,
      refreshToken
    );

    return {
      user,
      customer,
      tokens: { access_token: accessToken, refresh_token: refreshToken }
    };
  });
};

export const loginUser = async (data) => {
  const { email, password } = data;

  const user = await User.findOne({
    where: { email },
    include: [{ model: Customer, as: "customer" }]
  });

  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const isMatch = await comparePassword(password, user.password_hash);
  if (!isMatch) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const accessToken = generateAccessToken({
    id: user.id,
    email: user.email,
    role: user.role,
    customer_id: user.customer_id
  });
  const refreshToken = generateRefreshToken({
    id: user.id,
    email: user.email,
    role: user.role
  });

  await redisClient.setEx(
    `${constants.REFRESH_ACCCESS_TOKEN_KEY}:${user.id}`,
    config.jwt.refreshTTL,
    refreshToken
  );

  return {
    user,
    tokens: { access_token: accessToken, refresh_token: refreshToken }
  };
};

export const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    throw new UnauthorizedError("Missing refresh token");
  }

  // Verify refresh token signature using REFRESH_TOKEN_SECRET
  const payload = verifyRefreshToken(refreshToken);
  if (!payload || !payload.id) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  // SECURITY: Check if refresh token exists in Redis allow-list
  const stored = await redisClient.get(
    `${constants.REFRESH_ACCCESS_TOKEN_KEY}:${payload.id}`
  );
  if (!stored || stored !== refreshToken) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  const user = await User.findByPk(payload.id);
  if (!user) {
    throw new NotFoundError("User");
  }

  // Generate new access token
  const newAccess = generateAccessToken({
    id: user.id,
    email: user.email,
    role: user.role,
    customer_id: user.customer_id
  });

  // SECURITY BEST PRACTICE: Refresh Token Rotation
  // Invalidate old refresh token and generate a new one
  await redisClient.del(`${constants.REFRESH_ACCCESS_TOKEN_KEY}:${payload.id}`);

  const newRefresh = generateRefreshToken({
    id: user.id,
    email: user.email,
    role: user.role
  });
  await redisClient.setEx(
    `${constants.REFRESH_ACCCESS_TOKEN_KEY}:${user.id}`,
    config.jwt.refreshTTL,
    newRefresh
  );

  return {
    access_token: newAccess,
    refresh_token: newRefresh // New refresh token for rotation
  };
};

export const logoutUser = async (refreshToken) => {
  if (!refreshToken) return;

  try {
    const payload = verifyRefreshToken(refreshToken);
    if (payload && payload.id) {
      await redisClient.del(`${constants.REFRESH_ACCCESS_TOKEN_KEY}:${payload.id}`);
    }
  } catch (err) {
    // Token might be invalid, but we still want to allow logout
    console.log("Logout: Token verification failed", err.message);
  }
};

