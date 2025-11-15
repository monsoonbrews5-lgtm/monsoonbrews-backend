import { User, Customer } from "../models/index.js";
import { NotFoundError } from "../utils/index.js";

export const getMe = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ["password_hash"] },
    include: [{ model: Customer, as: "customer" }]
  });

  if (!user) {
    throw new NotFoundError("User");
  }

  return user;
};

export const updateMe = async (userId, patch) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new NotFoundError("User");
  }

  // Only allow certain fields
  const allowed = ["name", "email"];
  allowed.forEach((k) => {
    if (k in patch) user[k] = patch[k];
  });

  await user.save();

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    customer_id: user.customer_id
  };
};
