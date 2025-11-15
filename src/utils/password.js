import bcrypt from "bcrypt";
import config from "../config/config.js";

export const hashPassword = async (plainText) => {
  const salt = await bcrypt.genSalt(config.bcrypt.saltRounds);
  return bcrypt.hash(plainText, salt);
};

export const comparePassword = async (plainText, hash) => {
  return bcrypt.compare(plainText, hash);
};
