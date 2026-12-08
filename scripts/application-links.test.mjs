import assert from 'node:assert/strict';
import test from 'node:test';
import { applications } from '../content/applications/index.mjs';
import { applicationId, issueApplicationToken, verifyApplicationToken } from '../content/applications/links.mjs';
import handler from '../netlify/functions/application.mjs';

const key = 'a'.repeat(64);
const application = applications[0];
const now = 2_000_000_000;
const token = issueApplicationToken(application, now + 60, key);

test('signed tokens bind the application, expiration, key, and link version', () => {
  assert.equal(verifyApplicationToken(token, applications, key, now), application);
  assert.equal(verifyApplicationToken(token, applications, key, now + 60), undefined);
  assert.equal(verifyApplicationToken(token, applications, 'b'.repeat(64), now), undefined);
  assert.equal(verifyApplicationToken(token, applications, undefined, now), undefined);
  assert.equal(verifyApplicationToken(token.replace(String(now + 60), String(now + 600)), applications, key, now), undefined);
  assert.equal(verifyApplicationToken(token.replace(applicationId(application), applicationId(applications[1])), applications, key, now), undefined);
  assert.equal(verifyApplicationToken(token, [{ ...application, linkVersion: 2 }], key, now), undefined);
  assert.throws(() => issueApplicationToken(application, now + 60, 'short'), /APPLICATION_SIGNING_KEY/);
});

test('Apply renders signed and legacy links and rejects invalid tokens', async t => {
  const signingKey = process.env.APPLICATION_SIGNING_KEY;
  const previousLegacyToken = process.env[application.tokenEnv];
  const legacyToken = 'c'.repeat(64);
  process.env.APPLICATION_SIGNING_KEY = key;
  process.env[application.tokenEnv] = legacyToken;
  t.after(() => {
    if (signingKey === undefined) delete process.env.APPLICATION_SIGNING_KEY;
    else process.env.APPLICATION_SIGNING_KEY = signingKey;
    if (previousLegacyToken === undefined) delete process.env[application.tokenEnv];
    else process.env[application.tokenEnv] = previousLegacyToken;
  });

  const issuedAt = Math.floor(Date.now() / 1000);
  const signedToken = issueApplicationToken(application, issuedAt + 60, key);
  const request = (value, method = 'GET') => handler(
    new Request('https://example.com/apply/', { method }), { params: { token: value } },
  );
  const signedResponse = request(signedToken);
  assert.equal(signedResponse.status, 200);
  assert.equal(signedResponse.headers.get('Cache-Control'), 'private, no-store');
  assert.ok((await signedResponse.text()).includes(application.company));
  assert.equal(request(legacyToken).status, 200);
  assert.equal(request(issueApplicationToken(application, issuedAt - 1, key)).status, 404);
  assert.equal(request(signedToken + 'x').status, 404);
  assert.equal(request(signedToken, 'HEAD').status, 200);
  assert.equal(await request(signedToken, 'HEAD').text(), '');
});
