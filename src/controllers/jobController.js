const { getFirestore, isFirebaseConnected } = require('../config/firebase');
const store = require('../services/inMemoryStore');

exports.createJob = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const job = store.createJob(req.body);
      return res.status(201).json(job);
    }

    const db = getFirestore();
    const payload = {
      ...req.body,
      status: req.body.status || 'pending',
      createdAt: new Date().toISOString(),
    };
    const docRef = await db.collection('jobs').add(payload);
    const job = { _id: docRef.id, ...payload };

    return res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

exports.getCustomerJobs = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const jobs = store.listJobsByCustomerId(req.params.customerId);
      return res.json(jobs);
    }

    const db = getFirestore();
    const snapshot = await db
      .collection('jobs')
      .where('customerId', '==', req.params.customerId)
      .get();

    const jobs = snapshot.docs
      .map((doc) => ({ _id: doc.id, ...doc.data() }))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

    return res.json(jobs);
  } catch (error) {
    next(error);
  }
};

exports.cancelJob = async (req, res, next) => {
  try {
    if (!isFirebaseConnected()) {
      const job = store.cancelJob(req.params.id);

      if (!job) {
        return res.status(404).json({ message: 'Job not found' });
      }

      return res.json(job);
    }

    const db = getFirestore();
    const ref = db.collection('jobs').doc(req.params.id);
    const snapshot = await ref.get();

    if (!snapshot.exists) {
      return res.status(404).json({ message: 'Job not found' });
    }

    await ref.update({ status: 'cancelled' });
    const updated = await ref.get();

    return res.json({ _id: updated.id, ...updated.data() });
  } catch (error) {
    next(error);
  }
};
