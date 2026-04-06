const Record = require('./record.model');
const ApiError = require('../../utils/apiError');

const createRecord = async (data, userId) => {
  const record = await Record.create({ ...data, createdBy: userId });
  return record;
};

const getAllRecords = async (query) => {
  const {
    page = 1,
    limit = 10,
    type,
    category,
    startDate,
    endDate,
    sortBy = 'date',
    order = 'desc',
  } = query;

  const filter = { isDeleted: false };

  if (type) filter.type = type;
  if (category) filter.category = category.toLowerCase();
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;
  const sortOrder = order === 'asc' ? 1 : -1;

  const [records, total] = await Promise.all([
    Record.find(filter)
      .populate('createdBy', 'name email')
      .skip(skip)
      .limit(Number(limit))
      .sort({ [sortBy]: sortOrder }),
    Record.countDocuments(filter),
  ]);

  return {
    records,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getRecordById = async (id) => {
  const record = await Record.findOne({ _id: id, isDeleted: false })
    .populate('createdBy', 'name email');
  if (!record) throw new ApiError('Record not found', 404);
  return record;
};

const updateRecord = async (id, data) => {
  const record = await Record.findOne({ _id: id, isDeleted: false });
  if (!record) throw new ApiError('Record not found', 404);

  Object.assign(record, data);
  await record.save();
  return record;
};

const deleteRecord = async (id) => {
  const record = await Record.findOne({ _id: id, isDeleted: false });
  if (!record) throw new ApiError('Record not found', 404);

  record.isDeleted = true;
  await record.save();
  return { message: 'Record deleted successfully' };
};

module.exports = { createRecord, getAllRecords, getRecordById, updateRecord, deleteRecord };