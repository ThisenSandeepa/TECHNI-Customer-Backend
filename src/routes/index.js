const express = require('express');

const customerRoutes = require('./customerRoutes');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Techni Customer Backend is running',
    routes: {
      health: ['/health', '/api/health'],
      customers: ['/api/customers'],
    },
  });
});

router.use('/customers', customerRoutes);

module.exports = router;
