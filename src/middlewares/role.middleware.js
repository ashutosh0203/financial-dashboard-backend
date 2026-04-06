const ApiError = require('../utils/apiError');

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(`Access denied. Required roles: ${roles.join(', ')}`, 403)
      );
    }
    next();
  };
};

module.exports = { allowRoles };