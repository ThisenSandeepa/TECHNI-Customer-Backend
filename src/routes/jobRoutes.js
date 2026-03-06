const express = require('express');

const controller = require('../controllers/jobController');

const router = express.Router();

router.post('/create', controller.createJob);
router.get('/customer/:customerId', controller.getCustomerJobs);
router.post('/cancel/:id', controller.cancelJob);

module.exports = router;
