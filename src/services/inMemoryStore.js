const { randomUUID } = require('crypto');

const customers = new Map();
const workers = new Map();
const jobs = new Map();

const now = () => new Date().toISOString();

const createCustomer = (payload) => {
  const id = randomUUID();
  const record = { _id: id, ...payload, createdAt: now() };
  customers.set(id, record);
  return record;
};

const getCustomerById = (id) => customers.get(id) || null;

const createWorker = (payload) => {
  const id = randomUUID();
  const record = { _id: id, rating: 0, createdAt: now(), ...payload };
  workers.set(id, record);
  return record;
};

const getWorkerById = (id) => workers.get(id) || null;

const listWorkers = () =>
  [...workers.values()].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

const createJob = (payload) => {
  const id = randomUUID();
  const record = {
    _id: id,
    status: 'pending',
    createdAt: now(),
    ...payload,
  };

  jobs.set(id, record);
  return record;
};

const listJobsByCustomerId = (customerId) =>
  [...jobs.values()]
    .filter((job) => job.customerId === customerId)
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

const cancelJob = (id) => {
  const existing = jobs.get(id);
  if (!existing) {
    return null;
  }

  const updated = { ...existing, status: 'cancelled' };
  jobs.set(id, updated);
  return updated;
};

module.exports = {
  createCustomer,
  getCustomerById,
  createWorker,
  getWorkerById,
  listWorkers,
  createJob,
  listJobsByCustomerId,
  cancelJob,
};
