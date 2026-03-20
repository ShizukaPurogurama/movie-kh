import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { ref, update } from 'firebase/database';
import {
  auth,
  database,
  firebaseConfigDebugMessage,
  firebaseEnabled,
  firebaseUnavailableMessage,
} from '@/lib/firebase';

const mapAuthError = (error) => {
  const code = error?.code ?? '';

  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found' ||
    code === 'auth/invalid-email'
  ) {
    return 'Email or password is incorrect.';
  }

  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Please wait and try again.';
  }

  if (code === 'auth/network-request-failed') {
    return 'Connection failed. Please try again.';
  }

  return firebaseUnavailableMessage;
};

export const subscribeAuth = (callback) => {
  if (!firebaseEnabled || !auth) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, (user) => {
    callback(
      user
        ? {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            avatar: user.photoURL,
          }
        : null,
    );
  });
};

export const registerWithEmail = async () => {
  throw new Error('Sign up is disabled for this platform.');
};

export const loginWithEmail = async ({ email, password }) => {
  if (!firebaseEnabled || !auth) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    throw new Error(firebaseUnavailableMessage);
  }

  try {
    const credentials = await signInWithEmailAndPassword(auth, email.trim(), password);
    return credentials.user;
  } catch (error) {
    console.error(error);
    throw new Error(mapAuthError(error));
  }
};

export const logoutCurrentUser = async () => {
  if (!firebaseEnabled || !auth) {
    return;
  }

  await signOut(auth);
};

export const updateUserRecord = async (uid, updates) => {
  if (!firebaseEnabled || !database) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    throw new Error(firebaseUnavailableMessage);
  }

  await update(ref(database, `users/${uid}`), updates);
};
