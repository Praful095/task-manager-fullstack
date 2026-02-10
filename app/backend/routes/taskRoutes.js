const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  updateStatus,
  getTaskStats,
  bulkUpdate,
  bulkDelete
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { createTaskValidator, updateTaskValidator, handleValidationErrors } = require('../middleware/validator');

router.get('/stats/overview', protect, getTaskStats);
router.get('/', protect, getTasks);
router.post('/', protect, createTaskValidator, handleValidationErrors, createTask);
router.patch('/bulk/update', protect, bulkUpdate);
router.delete('/bulk/delete', protect, bulkDelete);
router.get('/:id', protect, getTask);
router.put('/:id', protect, updateTaskValidator, handleValidationErrors, updateTask);
router.delete('/:id', protect, deleteTask);
router.patch('/:id/status', protect, updateStatus);

module.exports = router;
