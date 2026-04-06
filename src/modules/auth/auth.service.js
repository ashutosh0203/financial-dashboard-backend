const jwt = require('jsonwebtoken');
const User = require('../users/user.model');
const ApiError = require('../../utils/apiError');

const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email, isDeleted: false });
  if (existing) throw new ApiError('Email already in use', 409);

  const user = await User.create({ name, email, password, role });
  const token = generateToken(user._id, user.role);

  return {
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email, isDeleted: false });
  if (!user) throw new ApiError('Invalid credentials', 401);
  if (!user.isActive) throw new ApiError('Account is inactive', 403);

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ApiError('Invalid credentials', 401);

  const token = generateToken(user._id, user.role);

  return {
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  };
};

module.exports = { register, login };