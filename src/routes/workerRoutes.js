const express = require('express');

const controller = require('../controllers/workerController');

const router = express.Router();

router.post('/profile', controller.createProfile);
router.get('/profile/:id', controller.getProfile);
router.get('/', controller.listWorkers);

module.exports = router;
