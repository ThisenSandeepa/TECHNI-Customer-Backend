const { getFirestore, isFirebaseConnected } = require('../config/firebase');
const store = require('../services/inMemoryStore');

exports.createProfile = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const worker = store.createWorker(req.body);
      return res.status(201).json(worker);
    }

    const db = getFirestore();
    const payload = {
      rating: 0,
      createdAt: new Date().toISOString(),
      ...req.body,
    };
    const docRef = await db.collection('workers').add(payload);
    const worker = { _id: docRef.id, ...payload };

    return res.status(201).json(worker);
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const worker = store.getWorkerById(req.params.id);

      if (!worker) {
        return res.status(404).json({ message: 'Worker not found' });
      }

      return res.json(worker);
    }

    const db = getFirestore();
    const doc = await db.collection('workers').doc(req.params.id).get();

    if (!doc.exists) {
      return res.status(404).json({ message: 'Worker not found' });
    }

    const worker = { _id: doc.id, ...doc.data() };
    return res.json(worker);
  } catch (error) {
    next(error);
  }
};

exports.listWorkers = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const workers = store.listWorkers();
      return res.json(workers);
    }

    const db = getFirestore();
    const snapshot = await db.collection('workers').get();
    const workers = snapshot.docs
      .map((doc) => ({ _id: doc.id, ...doc.data() }))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

    return res.json(workers);
  } catch (error) {
    next(error);
  }
};
