const express = require('express');
const router = express.Router();

const controller = require('../controllers/customerController');

router.post('/profile', controller.createProfile);
router.get('/profile/:id', controller.getProfile);

module.exports = router;
