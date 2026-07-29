/**
 * Safe shim for expo-secure-store.
 *
 * Used when running in Expo Go or any environment where the native
 * ExpoSecureStore / ExpoCryptoAES module is not compiled in.
 * Falls back to an in-memory key-value store so that @clerk/clerk-expo
 * can boot without crashing. Tokens won't survive process restarts, but
 * the app won't crash and auth flows will work for the session lifetime.
 */

const store = {};

const AFTER_FIRST_UNLOCK = 1;
const ALWAYS = 2;
const ALWAYS_THIS_DEVICE_ONLY = 3;
const AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY = 4;
const WHEN_PASSCODE_SET_THIS_DEVICE_ONLY = 5;
const WHEN_UNLOCKED = 6;
const WHEN_UNLOCKED_THIS_DEVICE_ONLY = 7;

async function getItemAsync(key, _options) {
  return store[key] !== undefined ? store[key] : null;
}

async function setItemAsync(key, value, _options) {
  store[key] = value;
}

async function deleteItemAsync(key, _options) {
  delete store[key];
}

function getItem(key) {
  return store[key] !== undefined ? store[key] : null;
}

function setItem(key, value) {
  store[key] = value;
}

function deleteItem(key) {
  delete store[key];
}

async function isAvailableAsync() {
  return false;
}

module.exports = {
  getItemAsync,
  setItemAsync,
  deleteItemAsync,
  getItem,
  setItem,
  deleteItem,
  isAvailableAsync,
  AFTER_FIRST_UNLOCK,
  ALWAYS,
  ALWAYS_THIS_DEVICE_ONLY,
  AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
  WHEN_PASSCODE_SET_THIS_DEVICE_ONLY,
  WHEN_UNLOCKED,
  WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};
