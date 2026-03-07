const { getFirestore, isFirebaseConnected } = require('../config/firebase');
const store = require('../services/inMemoryStore');

exports.createProfile = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const customer = store.createCustomer(req.body);
      return res.status(201).json(customer);
    }

    const db = getFirestore();
    const payload = {
      ...req.body,
      createdAt: new Date().toISOString(),
    };
    const docRef = await db.collection('customers').add(payload);
    const customer = { _id: docRef.id, ...payload };

    return res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const customer = store.getCustomerById(req.params.id);

      if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
      }

      return res.json(customer);
    }

    const db = getFirestore();
    const doc = await db.collection('customers').doc(req.params.id).get();

    if (!doc.exists) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const customer = { _id: doc.id, ...doc.data() };
    return res.json(customer);
  } catch (error) {
    next(error);
  }
};
