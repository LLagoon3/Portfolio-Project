import { generateKeyPairSync } from 'node:crypto';
import { mysqlConnectionExtra } from './mysql-connection-options';

describe('MySQL server public key configuration', () => {
  it('keeps driver defaults when no key is configured', () => {
    expect(mysqlConnectionExtra()).toEqual({});
    expect(mysqlConnectionExtra('  ')).toEqual({});
  });

  it('passes the pinned RSA public key without enabling key retrieval', () => {
    const { publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
    const pem = publicKey.export({ type: 'spki', format: 'pem' }).toString();
    expect(mysqlConnectionExtra(Buffer.from(pem).toString('base64')))
      .toEqual({ serverPublicKey: pem });
  });

  it('rejects invalid base64 and malformed public keys', () => {
    expect(() => mysqlConnectionExtra('not base64!')).toThrow('canonical base64');
    expect(() => mysqlConnectionExtra(Buffer.from('not a key').toString('base64')))
      .toThrow('RSA public key');
  });

  it('rejects non-RSA keys', () => {
    const { publicKey } = generateKeyPairSync('ed25519');
    const pem = publicKey.export({ type: 'spki', format: 'pem' }).toString();
    expect(() => mysqlConnectionExtra(Buffer.from(pem).toString('base64')))
      .toThrow('RSA public key');
  });
});
