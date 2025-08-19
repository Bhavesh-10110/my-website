const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

// Home routes
router.get('/', homeController.getHome);
router.get('/about', homeController.getAbout);
router.get('/projects', homeController.getProjects);
router.get('/resume', homeController.getResume);
router.get('/blog', homeController.getBlog);
router.get('/contact', homeController.getContact);

module.exports = router;
