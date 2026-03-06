const customers = [];

const listCustomers = (req, res) => {
  res.json({
    success: true,
    count: customers.length,
    data: customers,
  });
};

const createCustomer = (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone) {
    return res.status(400).json({
      success: false,
      message: 'name and phone are required',
    });
  }

  const customer = {
    id: customers.length + 1,
    name,
    phone,
    createdAt: new Date().toISOString(),
  };

  customers.push(customer);

  return res.status(201).json({
    success: true,
    message: 'Customer created',
    data: customer,
  });
};

module.exports = {
  listCustomers,
  createCustomer,
};
