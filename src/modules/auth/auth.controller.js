const authService = require('./auth.service');
const apiResponse = require('../../utils/apiResponse');
const { registerSchema, loginSchema } = require('../../validators/auth.validator');

const register = async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      const errorMessage = parsed.error.issues.map(e => e.message).join(', ');
      return apiResponse(res, 400, false, errorMessage);
    }
    const result = await authService.register(parsed.data);
    return apiResponse(res, 201, true, 'User registered successfully', result);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      const errorMessage = parsed.error.issues.map(e => e.message).join(', ');
      return apiResponse(res, 400, false, errorMessage);
    }
    const result = await authService.login(parsed.data);
    return apiResponse(res, 200, true, 'Login successful', result);
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    return apiResponse(res, 200, true, 'User fetched successfully', req.user);
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe };