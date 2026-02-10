const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
  getAllUsers,
  getUserById
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { updateProfileValidator, changePasswordValidator, handleValidationErrors } = require('../middleware/validator');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfileValidator, handleValidationErrors, updateProfile);
router.put('/change-password', protect, changePasswordValidator, handleValidationErrors, changePassword);
router.delete('/profile', protect, deleteAccount);
router.get('/', protect, authorize('admin'), getAllUsers);
router.get('/:id', protect, authorize('admin'), getUserById);

module.exports = router;
