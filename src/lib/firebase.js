import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const requiredKeys = [
  'apiKey',
  'authDomain',
  'databaseURL',
  'projectId',
  'messagingSenderId',
  'appId',
];

export const missingFirebaseConfigKeys = requiredKeys.filter((key) => !firebaseConfig[key]);
export const firebaseEnabled = missingFirebaseConfigKeys.length === 0;
export const firebaseUnavailableMessage = 'Service is temporarily unavailable.';
export const firebaseConfigDebugMessage = firebaseEnabled
  ? ''
  : `Firebase configuration is incomplete. Missing: ${missingFirebaseConfigKeys.join(', ')}`;

let appInstance = null;
let authInstance = null;
let databaseInstance = null;

if (firebaseEnabled) {
  appInstance = initializeApp(firebaseConfig);
  authInstance = getAuth(appInstance);
  databaseInstance = getDatabase(appInstance);
}

export const app = appInstance;
export const auth = authInstance;
export const database = databaseInstance;
export const firebaseProject = firebaseConfig.projectId;
