const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  phone: String,
  name: String,
  email: String,
  birthDate: String,
  address: String,
  profileImage: String,
});

module.exports = mongoose.model('Customer', CustomerSchema);
