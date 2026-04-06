const userService = require('./user.service');
const apiResponse = require('../../utils/apiResponse');
const { updateUserSchema } = require('../../validators/user.validator');

const getAllUsers = async (req, res, next) => {
  try {
    const result = await userService.getAllUsers(req.query);
    return apiResponse(res, 200, true, 'Users fetched successfully', result);
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    return apiResponse(res, 200, true, 'User fetched successfully', user);
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const parsed = updateUserSchema.safeParse(req.body);
    if (!parsed.success) {
      const errorMessage = parsed.error.issues.map(e => e.message).join(', ');
      return apiResponse(res, 400, false, errorMessage);
    }
    const user = await userService.updateUser(req.params.id, parsed.data);
    return apiResponse(res, 200, true, 'User updated successfully', user);
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const result = await userService.deleteUser(req.params.id, req.user._id);
    return apiResponse(res, 200, true, result.message);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };