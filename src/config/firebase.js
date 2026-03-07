const admin = require('firebase-admin');

let firebaseInitialized = false;

const readPrivateKey = () => {
  if (!process.env.FIREBASE_PRIVATE_KEY) {
    return undefined;
  }

  return process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n');
};

const buildCredential = () => {
  if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  ) {
    return admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: readPrivateKey(),
    });
  }

  return admin.credential.applicationDefault();
};

const initFirebase = () => {
  if (firebaseInitialized) {
    return;
  }

  try {
    const credential = buildCredential();
    admin.initializeApp({ credential });
    firebaseInitialized = true;
    console.log('Firebase initialized');
  } catch (error) {
    firebaseInitialized = false;
    console.warn(`Firebase initialization failed: ${error.message}`);
    console.warn('Backend will use in-memory fallback store.');
  }
};

const isFirebaseConnected = () => firebaseInitialized;

const getFirestore = () => {
  if (!firebaseInitialized) {
    return null;
  }

  return admin.firestore();
};

module.exports = initFirebase;
module.exports.isFirebaseConnected = isFirebaseConnected;
module.exports.getFirestore = getFirestore;
