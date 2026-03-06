const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

mongoose.set('bufferCommands', false);

const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'techni-customer-backend' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'techni-customer-backend' });
});

app.get('/api', (req, res) => {
  res.json({ message: 'TECHNI Customer Backend API' });
});

app.use('/api', routes);

app.use(errorHandler);

module.exports = app;
