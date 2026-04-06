const dashboardService = require('./dashboard.service');
const apiResponse = require('../../utils/apiResponse');

const getSummary = async (req, res, next) => {
  try {
    const data = await dashboardService.getSummary();
    return apiResponse(res, 200, true, 'Summary fetched successfully', data);
  } catch (err) {
    next(err);
  }
};

const getByCategory = async (req, res, next) => {
  try {
    const data = await dashboardService.getByCategory();
    return apiResponse(res, 200, true, 'Category breakdown fetched successfully', data);
  } catch (err) {
    next(err);
  }
};

const getTrends = async (req, res, next) => {
  try {
    const data = await dashboardService.getTrends();
    return apiResponse(res, 200, true, 'Trends fetched successfully', data);
  } catch (err) {
    next(err);
  }
};

const getRecentActivity = async (req, res, next) => {
  try {
    const data = await dashboardService.getRecentActivity();
    return apiResponse(res, 200, true, 'Recent activity fetched successfully', data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getSummary, getByCategory, getTrends, getRecentActivity };