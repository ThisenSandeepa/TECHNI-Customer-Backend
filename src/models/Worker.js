const mongoose = require('mongoose');

const WorkerSchema = new mongoose.Schema({
  phone: String,
  name: String,
  email: String,
  skills: [String],
  serviceArea: String,
  profileImage: String,
  rating: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Worker', WorkerSchema);
