const express = require('express');
const { createProject, getProjects, getProjectById, updateProjectMembers } = require('../controllers/projectController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/roleMiddleware');

const router = express.Router();

// Both Admin and Member can view projects (Members view their own)
router.route('/').get(protect, getProjects);

// Only Admin can create projects
router.route('/').post(protect, admin, createProject);

// Both can view project details (UI should ensure they are part of it)
router.route('/:id').get(protect, getProjectById);

// Only Admin can add/remove members
router.route('/:id/members').put(protect, admin, updateProjectMembers);

module.exports = router;
