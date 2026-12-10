import crypto from "node:crypto";

// AES-256-GCM encryption for secrets we must store and read back later
// (like GitHub access tokens). Stored format: v1:iv:authTag:ciphertext (base64)
export function createTokenCipher(keyBase64) {
  const key = Buffer.from(keyBase64, "base64");
  if (key.length !== 32) {
    throw new Error("TOKEN_ENCRYPTION_KEY must be 32 random bytes, base64-encoded");
  }

  return {
    encrypt(plainText) {
      const iv = crypto.randomBytes(12);
      const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
      const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
      return ["v1", iv, cipher.getAuthTag(), encrypted].map((part) => (Buffer.isBuffer(part) ? part.toString("base64") : part)).join(":");
    },

    decrypt(stored) {
      const [version, iv, authTag, encrypted] = stored.split(":");
      if (version !== "v1") throw new Error("Unknown encrypted token format");

      const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "base64"));
      decipher.setAuthTag(Buffer.from(authTag, "base64"));
      return Buffer.concat([decipher.update(Buffer.from(encrypted, "base64")), decipher.final()]).toString("utf8");
    },
  };
}
