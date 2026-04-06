const jwt = require('jsonwebtoken');
const ApiError = require('../utils/apiError');
const User = require('../modules/users/user.model');

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new ApiError('No token provided, access denied', 401));
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');
    if (!user || user.isDeleted) {
      return next(new ApiError('User no longer exists', 401));
    }
    if (!user.isActive) {
      return next(new ApiError('Account is inactive', 403));
    }

    req.user = user; // attach user to request
    next();
  } catch (err) {
    return next(new ApiError('Invalid or expired token', 401));
  }
};

module.exports = { protect };