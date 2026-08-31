import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';

if (!process.env.ENCRYPTION_KEY) throw new Error('ENCRYPTION_KEY environment variable is required');
const rawKey = process.env.ENCRYPTION_KEY;
const SECRET_KEY = rawKey.length === 64 ? Buffer.from(rawKey, 'hex') : Buffer.from(rawKey, 'utf8');
if (SECRET_KEY.length !== 32) {
  throw new Error(`ENCRYPTION_KEY must be exactly 32 bytes (got ${SECRET_KEY.length}). Use a 32-char string or 64-char hex string.`);
}

export interface EncryptedEnvPayload {
  encryptedPayload: string;
  iv: string;
}

export const ecryptAESnGCM = (plainText: string): EncryptedEnvPayload => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, iv);
  
  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  const authTag = cipher.getAuthTag().toString('hex');

  return {
    encryptedPayload: `${authTag}:${encrypted}`,
    iv: iv.toString('hex'),
  };
};

export const decryptAESnGCM = (encryptedPayload: string, ivHex: string): string => {
  const [authTagHex, encryptedText] = encryptedPayload.split(':');
  
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  
  const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, iv);
  decipher.setAuthTag(authTag);
  
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
};
