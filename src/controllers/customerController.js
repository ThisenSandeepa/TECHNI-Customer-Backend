const Customer = require('../models/Customer');

exports.createProfile = async (req, res, next) => {
  try {
    const customer = new Customer(req.body);

    await customer.save();

    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    res.json(customer);
  } catch (error) {
    next(error);
  }
};
