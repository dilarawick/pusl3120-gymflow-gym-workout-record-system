// Role-based access control. Use after authenticate.
import { sendError } from '../utils/apiResponse.js';

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return sendError(res, 403, 'You do not have permission to do that.');
  }
  return next();
};
