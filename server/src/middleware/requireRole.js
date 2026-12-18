const ApiError = require('../utils/ApiError');

const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return next(
      new ApiError(403, `Access denied. Required role: ${allowedRoles.join(' or ')}`)
    );
  }
  next();
};

module.exports = { requireRole };