import { verifyAccessToken } from "../utils/index.js";
import { UnauthorizedError, ForbiddenError } from "../utils/index.js";
import { sendError } from "../utils/index.js";

export const adminAuth = (opts = {}) => async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return sendError(res, "Missing Authorization header", 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verifyAccessToken(token);
    
    // Check if user has admin role
    const adminRoles = ["super_admin", "manager", "staff"];
    if (!adminRoles.includes(payload.role)) {
      return sendError(res, "Forbidden: Admin access required", 403);
    }

    // Check if specific roles are required
    if (opts.roles && !opts.roles.includes(payload.role)) {
      return sendError(res, "Forbidden: Insufficient permissions", 403);
    }

    // Attach admin to request
    req.admin = payload;
    next();
  } catch (err) {
    return sendError(res, "Invalid or expired token", 401);
  }
};

