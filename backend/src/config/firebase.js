const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');
const logger = require('./logger');

let firebaseApp = null;
let isInitialized = false;

try {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || path.join(__dirname, '../../serviceAccountKey.json');
  
  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    isInitialized = true;
    logger.info('Firebase Admin SDK initialized successfully from serviceAccountKey.json');
  } else if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY &&
    !process.env.FIREBASE_PRIVATE_KEY.includes('...')
  ) {
    const privateKey = process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n');
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: privateKey,
      }),
    });
    isInitialized = true;
    logger.info('Firebase Admin SDK initialized from environment variables');
  } else {
    logger.warn('Firebase Admin credentials not found or placeholder values used. Demo Auth mode will be available for development.');
  }
} catch (error) {
  logger.warn(`Firebase Admin SDK initialization note: ${error.message}`);
}

module.exports = {
  admin,
  firebaseApp,
  isFirebaseInitialized: () => isInitialized,
};
