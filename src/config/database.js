const mongoose = require('mongoose');

mongoose.set('bufferCommands', false);

let dbConnected = false;

const isDatabaseConnected = () => dbConnected;

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.warn('MONGO_URI is not set. Starting without a MongoDB connection.');
    dbConnected = false;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    dbConnected = true;

    console.log('MongoDB connected');
  } catch (error) {
    dbConnected = false;
    console.error('MongoDB connection failed:', error.message);
  }
};

mongoose.connection.on('disconnected', () => {
  dbConnected = false;
});

module.exports = connectDB;
module.exports.isDatabaseConnected = isDatabaseConnected;
