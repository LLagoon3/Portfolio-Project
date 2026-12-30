import { createPublicKey } from 'node:crypto';

export function mysqlConnectionExtra(encodedKey?: string): { serverPublicKey?: string } {
  const encoded = encodedKey?.trim();
  if (!encoded) return {};

  const decoded = Buffer.from(encoded, 'base64');
  if (decoded.toString('base64') !== encoded) {
    throw new Error('DB_SERVER_PUBLIC_KEY_BASE64 must contain canonical base64.');
  }
  const pem = decoded.toString('utf8');
  try {
    if (!pem.startsWith('-----BEGIN PUBLIC KEY-----') ||
        createPublicKey(pem).asymmetricKeyType !== 'rsa') {
      throw new Error('Invalid RSA public key');
    }
  } catch {
    throw new Error('DB_SERVER_PUBLIC_KEY_BASE64 must contain an RSA public key.');
  }

  return { serverPublicKey: pem };
}
