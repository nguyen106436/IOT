const express = require('express');
const router = express.Router();
const locationController = require('../controllers/location.controller');

// Lấy danh sách
router.get('/locations', locationController.getLocations);

// Tạo mới
router.post('/locations', locationController.createLocation);

module.exports = router;
