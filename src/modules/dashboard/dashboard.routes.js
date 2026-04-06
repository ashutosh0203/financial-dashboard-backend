const express = require('express');
const router = express.Router();
const {
  getSummary,
  getByCategory,
  getTrends,
  getRecentActivity,
} = require('./dashboard.controller');
const { protect } = require('../../middlewares/auth.middleware');
const { allowRoles } = require('../../middlewares/role.middleware');

router.use(protect);

// All roles
router.get('/summary', getSummary);
router.get('/by-category', getByCategory);
router.get('/recent', getRecentActivity);

// Analyst + Admin only
router.get('/trends', allowRoles('analyst', 'admin'), getTrends);

module.exports = router;