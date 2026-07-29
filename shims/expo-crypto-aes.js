/**
 * Safe shim for expo-crypto's AES native module (ExpoCryptoAES).
 *
 * This shim replaces the native module object with a stub so that
 * expo-crypto can be imported without crashing in environments where
 * the ExpoCryptoAES native module has not been compiled in.
 *
 * AES encryption/decryption will not work, but the rest of expo-crypto
 * (digests, random bytes, UUIDs) will continue to work fine because those
 * use a different native module (ExpoCrypto), not this one.
 */

const notAvailable = () => {
  throw new Error(
    '[shim] AES encryption is not available in this build. ' +
    'Run `expo prebuild` and rebuild the native app to enable it.'
  );
};

module.exports = {
  // Stubs for AES key classes / sealed data — these should never be called
  // in Expo Go / dev builds because Clerk does not use AES directly.
  EncryptionKey: class EncryptionKey {},
  SealedData: class SealedData {
    static fromParts() { notAvailable(); }
    static fromCombined() { notAvailable(); }
  },
  encryptAsync: notAvailable,
  decryptAsync: notAvailable,
};
