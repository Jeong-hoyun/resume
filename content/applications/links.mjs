import { createHmac, timingSafeEqual } from 'node:crypto';

const keyPattern = /^[a-f0-9]{64}$/;
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const signedTokenPattern = /^v1\.([a-z0-9-]{1,80})\.([1-9]\d{0,11})\.([a-f0-9]{64})$/;

export function applicationId({ id, tokenEnv }) {
  return id ?? tokenEnv?.replace(/^APPLICATION_TOKEN_/, '').toLowerCase().replaceAll('_', '-');
}

function sign(payload, key, version) {
  return createHmac('sha256', Buffer.from(key, 'hex'))
    .update(`resume-apply:${version}:${payload}`)
    .digest('hex');
}

export function issueApplicationToken(application, expiresAt, key) {
  const id = applicationId(application);
  if (!id || id.length > 80 || !idPattern.test(id)) throw new Error('Invalid application ID');
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= 0 || expiresAt > 999999999999) {
    throw new Error('Invalid expiration time');
  }
  if (typeof key !== 'string' || !keyPattern.test(key)) {
    throw new Error('APPLICATION_SIGNING_KEY must be 64 lowercase hexadecimal characters');
  }

  const payload = `v1.${id}.${expiresAt}`;
  return `${payload}.${sign(payload, key, application.linkVersion ?? 1)}`;
}

export function verifyApplicationToken(token, applications, key, now = Math.floor(Date.now() / 1000)) {
  if (typeof token !== 'string' || token.length > 161 || typeof key !== 'string' || !keyPattern.test(key)) {
    return undefined;
  }

  const match = signedTokenPattern.exec(token);
  if (!match || match[0] !== token) return undefined;
  const [, id, expiresAt, signature] = match;
  if (Number(expiresAt) <= now) return undefined;

  const application = applications.find(entry => applicationId(entry) === id);
  if (!application) return undefined;
  const expected = sign(`v1.${id}.${expiresAt}`, key, application.linkVersion ?? 1);
  return timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(expected, 'hex')) ? application : undefined;
}
