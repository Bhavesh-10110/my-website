const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Admin routes
router.get('/', adminController.getDashboard);
router.get('/resume', adminController.getManageResume);
router.get('/projects', adminController.getManageProjects);
router.get('/blog', adminController.getManageBlog);

module.exports = router;
