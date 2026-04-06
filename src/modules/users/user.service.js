const User = require('./user.model');
const ApiError = require('../../utils/apiError');

const getAllUsers = async (query) => {
  const { page = 1, limit = 10, role, isActive } = query;

  const filter = { isDeleted: false };
  if (role) filter.role = role;
  if (isActive !== undefined) filter.isActive = isActive === 'true';

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find(filter)
      .select('-password')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 }),
    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getUserById = async (id) => {
  const user = await User.findOne({ _id: id, isDeleted: false }).select('-password');
  if (!user) throw new ApiError('User not found', 404);
  return user;
};

const updateUser = async (id, data) => {
  const user = await User.findOne({ _id: id, isDeleted: false });
  if (!user) throw new ApiError('User not found', 404);

  Object.assign(user, data);
  await user.save();

  const { password, ...updated } = user.toObject();
  return updated;
};

const deleteUser = async (id, requestingUserId) => {
  if (id === requestingUserId.toString()) {
    throw new ApiError('You cannot delete your own account', 400);
  }

  const user = await User.findOne({ _id: id, isDeleted: false });
  if (!user) throw new ApiError('User not found', 404);

  user.isDeleted = true;
  user.isActive = false;
  await user.save();

  return { message: 'User deleted successfully' };
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };