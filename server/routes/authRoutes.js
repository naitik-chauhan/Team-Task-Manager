const express = require('express');
const { registerUser, loginUser, getAllUsers } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
// `admin` is not used in authRoutes currently, but if needed, it should come from roleMiddleware.
// const { admin } = require('../middlewares/roleMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/users', protect, getAllUsers); // Used for fetching users to assign to projects/tasks

module.exports = router;
