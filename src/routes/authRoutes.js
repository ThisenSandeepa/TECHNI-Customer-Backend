const express = require('express');

const controller = require('../controllers/authController');

const router = express.Router();

router.post('/send-otp', controller.sendOTP);
router.post('/verify-otp', controller.verifyOTP);

module.exports = router;
