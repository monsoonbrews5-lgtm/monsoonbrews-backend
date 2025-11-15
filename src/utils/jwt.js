import jwt from "jsonwebtoken";
import config from "../config/config.js";

export const generateAccessToken = (payload) => {
  try {
    return jwt.sign(payload, config.jwt.accessSecret, { expiresIn: config.jwt.accessExpiresIn });
  } catch (error) {
    console.log("Error generating access token:", error.message);
    throw new Error(error.message);
  }
};

export const generateRefreshToken = (payload) => {  
  try {
    return jwt.sign(payload, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshExpiresIn });
  } catch (error) {
    console.log("Error generating refresh token:", error.message);
    throw new Error(error.message);
  }
};

export const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.accessSecret);
  } catch (error) {
    console.log("Error verifying access token:", error.message);
    throw error;
  }
};

export const verifyRefreshToken = (token) => {  
  try {
    return jwt.verify(token, config.jwt.refreshSecret);
  } catch (error) {
    console.log("Error verifying refresh token:", error.message);
    throw error;
  }
};
