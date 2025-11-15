import dotenv from "dotenv";
dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL,
  redisUrl: process.env.REDIS_URL,
  jwt: {
    accessSecret: process.env.ACCESS_TOKEN_SECRET,
    refreshSecret: process.env.REFRESH_TOKEN_SECRET,
    accessExpiresIn: process.env.ACCESS_TOKEN_EXPIRATION || "15m",
    refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRATION || "7d",
    refreshTTL: parseInt(process.env.REFRESH_TOKEN_TTL_DAYS || 7, 10) * 24 * 60 * 60,

  },
  bcrypt: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10
  },
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: parseInt(process.env.REFRESH_TOKEN_EXPIRATION, 10) * 1000
  }
};

export default config;
