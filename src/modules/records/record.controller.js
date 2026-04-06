const recordService = require('./record.service');
const apiResponse = require('../../utils/apiResponse');
const { createRecordSchema, updateRecordSchema } = require('../../validators/record.validator');

const createRecord = async (req, res, next) => {
  try {
    const parsed = createRecordSchema.safeParse(req.body);
    if (!parsed.success) {
      const errorMessage = parsed.error.issues.map(e => e.message).join(', ');
      return apiResponse(res, 400, false, errorMessage);
    }
    const record = await recordService.createRecord(parsed.data, req.user._id);
    return apiResponse(res, 201, true, 'Record created successfully', record);
  } catch (err) {
    next(err);
  }
};

const getAllRecords = async (req, res, next) => {
  try {
    const result = await recordService.getAllRecords(req.query);
    return apiResponse(res, 200, true, 'Records fetched successfully', result);
  } catch (err) {
    next(err);
  }
};

const getRecordById = async (req, res, next) => {
  try {
    const record = await recordService.getRecordById(req.params.id);
    return apiResponse(res, 200, true, 'Record fetched successfully', record);
  } catch (err) {
    next(err);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const parsed = updateRecordSchema.safeParse(req.body);
    if (!parsed.success) {
      const errorMessage = parsed.error.issues.map(e => e.message).join(', ');
      return apiResponse(res, 400, false, errorMessage);
    }
    const record = await recordService.updateRecord(req.params.id, parsed.data);
    return apiResponse(res, 200, true, 'Record updated successfully', record);
  } catch (err) {
    next(err);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    const result = await recordService.deleteRecord(req.params.id);
    return apiResponse(res, 200, true, result.message);
  } catch (err) {
    next(err);
  }
};

module.exports = { createRecord, getAllRecords, getRecordById, updateRecord, deleteRecord };