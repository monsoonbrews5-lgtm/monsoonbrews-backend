import { sendError } from '../utils/response.js';
import { AppError } from '../utils/errors.js';

export default (err, req, res, next) => {
  console.error('Error:', err);

  // Handle known operational errors
  if (err instanceof AppError) {
    return sendError(
      res,
      err.message,
      err.statusCode,
      err.errors || null
    );
  }

  // Handle validation errors (Zod)
  if (err.name === 'ZodError') {
    return sendError(
      res,
      'Validation failed',
      400,
      err.errors
    );
  }

  // Handle Sequelize errors
  if (err.name === 'SequelizeValidationError') {
    return sendError(
      res,
      'Validation failed',
      400,
      err.errors.map(e => ({ field: e.path, message: e.message }))
    );
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return sendError(
      res,
      'Resource already exists',
      409
    );
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return sendError(
      res,
      'Invalid or expired token',
      401
    );
  }

  // Default to 500 server error
  return sendError(
    res,
    process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    500
  );
};
  