const express = require('express');
const router = express.Router();
const {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require('./record.controller');
const { protect } = require('../../middlewares/auth.middleware');
const { allowRoles } = require('../../middlewares/role.middleware');

// All routes require login
router.use(protect);

// View access — all roles
router.get('/', getAllRecords);
router.get('/:id', getRecordById);

// Admin only
router.post('/', allowRoles('admin'), createRecord);
router.patch('/:id', allowRoles('admin'), updateRecord);
router.delete('/:id', allowRoles('admin'), deleteRecord);

module.exports = router;