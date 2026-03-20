import { get, onValue, push, ref, remove, set, update } from 'firebase/database';
import {
  database,
  firebaseConfigDebugMessage,
  firebaseEnabled,
  firebaseUnavailableMessage,
} from '@/lib/firebase';

export const subscribePath = (path, callback, errorCallback) => {
  if (!firebaseEnabled || !database) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    callback(null);
    errorCallback?.(new Error(firebaseUnavailableMessage));
    return () => {};
  }

  return onValue(
    ref(database, path),
    (snapshot) => callback(snapshot.val()),
    (error) => errorCallback?.(error),
  );
};

export const getPath = async (path) => {
  if (!firebaseEnabled || !database) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    throw new Error(firebaseUnavailableMessage);
  }

  const snapshot = await get(ref(database, path));
  return snapshot.val();
};

export const setPath = async (path, value) => {
  if (!firebaseEnabled || !database) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    throw new Error(firebaseUnavailableMessage);
  }

  await set(ref(database, path), value);
  return value;
};

export const updatePath = async (path, value) => {
  if (!firebaseEnabled || !database) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    throw new Error(firebaseUnavailableMessage);
  }

  await update(ref(database, path), value);
  return value;
};

export const removePath = async (path) => {
  if (!firebaseEnabled || !database) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    throw new Error(firebaseUnavailableMessage);
  }

  await remove(ref(database, path));
};

export const pushPath = async (path, value, customId) => {
  if (!firebaseEnabled || !database) {
    if (firebaseConfigDebugMessage) {
      console.error(firebaseConfigDebugMessage);
    }
    throw new Error(firebaseUnavailableMessage);
  }

  if (customId) {
    await set(ref(database, `${path}/${customId}`), value);
    return customId;
  }

  const pushedRef = push(ref(database, path));
  await set(pushedRef, value);
  return pushedRef.key;
};
