const express = require('express');
const { createTask, getTasksByProject, updateTaskStatus, getMyTasks, getDashboardStats } = require('../controllers/taskController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/roleMiddleware');

const router = express.Router();

// Dashboard routes
router.get('/my-tasks', protect, getMyTasks);
router.get('/dashboard-stats', protect, getDashboardStats);

// Tasks by Project
router.get('/project/:projectId', protect, getTasksByProject);

// Admin creates tasks
router.post('/', protect, admin, createTask);

// Member updates their own task status
router.put('/:id/status', protect, updateTaskStatus);

module.exports = router;
