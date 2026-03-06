const express = require('express');

const authRoutes = require('./authRoutes');
const customerRoutes = require('./customerRoutes');
const jobRoutes = require('./jobRoutes');
const workerRoutes = require('./workerRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/customers', customerRoutes);
router.use('/jobs', jobRoutes);
router.use('/workers', workerRoutes);

module.exports = router;
