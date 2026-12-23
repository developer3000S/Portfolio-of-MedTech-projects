import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AdminSessionStore,
  extractBearerToken,
  getConfiguredAdminCredentials,
  LoginRateLimiter,
  verifyAdminCredentials,
} from './auth';

test('getConfiguredAdminCredentials returns null when email or password is missing', () => {
  assert.equal(getConfiguredAdminCredentials({}), null);
  assert.equal(getConfiguredAdminCredentials({ ADMIN_EMAIL: 'a@b.c' }), null);
  assert.equal(getConfiguredAdminCredentials({ ADMIN_PASSWORD: 'secret' }), null);
  assert.deepEqual(
    getConfiguredAdminCredentials({ ADMIN_EMAIL: ' admin@example.com ', ADMIN_PASSWORD: 'pw' }),
    { email: 'admin@example.com', password: 'pw' },
  );
  assert.deepEqual(
    getConfiguredAdminCredentials({ ADMIN_EMAIL: '"admin@example.com"\r', ADMIN_PASSWORD: '"pw-123"\r' }),
    { email: 'admin@example.com', password: 'pw-123' },
  );
  assert.deepEqual(
    getConfiguredAdminCredentials({ ADMIN_EMAIL: "'admin@example.com'", ADMIN_PASSWORD: "'pw-123'" }),
    { email: 'admin@example.com', password: 'pw-123' },
  );
});

test('verifyAdminCredentials checks case-insensitive email and exact password', () => {
  const configured = { email: 'admin@example.com', password: 'Strong-Password-123!' };
  assert.equal(verifyAdminCredentials('admin@example.com', 'Strong-Password-123!', configured), true);
  assert.equal(verifyAdminCredentials(' ADMIN@EXAMPLE.COM ', 'Strong-Password-123!', configured), true);
  assert.equal(verifyAdminCredentials('admin@example.com', 'strong-password-123!', configured), false);
  assert.equal(verifyAdminCredentials('other@example.com', 'Strong-Password-123!', configured), false);
});

test('extractBearerToken parses valid Authorization header only', () => {
  assert.equal(extractBearerToken('Bearer abc.def_123'), 'abc.def_123');
  assert.equal(extractBearerToken('bearer tokenVal'), 'tokenVal');
  assert.equal(extractBearerToken('Basic abc'), null);
  assert.equal(extractBearerToken('Bearer '), null);
  assert.equal(extractBearerToken(undefined), null);
});

test('AdminSessionStore creates, verifies, expires, and revokes tokens', () => {
  const store = new AdminSessionStore(1000);
  const { token } = store.create('admin@example.com', 100);
  assert.ok(token.length >= 32);
  assert.equal(store.verify(token, 500)?.email, 'admin@example.com');
  assert.equal(store.verify(token, 1100), null);

  const second = store.create('admin@example.com', 2000);
  store.revoke(second.token);
  assert.equal(store.verify(second.token, 2100), null);
});

test('LoginRateLimiter blocks after threshold and resets after window or success', () => {
  const limiter = new LoginRateLimiter(3, 10_000);
  assert.equal(limiter.isBlocked('ip-1', 0), false);
  limiter.recordFailure('ip-1', 100);
  limiter.recordFailure('ip-1', 200);
  assert.equal(limiter.isBlocked('ip-1', 300), false);
  limiter.recordFailure('ip-1', 400);
  assert.equal(limiter.isBlocked('ip-1', 500), true);
  assert.equal(limiter.isBlocked('ip-1', 10_500), false);

  limiter.recordFailure('ip-2', 100);
  limiter.recordFailure('ip-2', 200);
  limiter.recordFailure('ip-2', 300);
  assert.equal(limiter.isBlocked('ip-2', 400), true);
  limiter.reset('ip-2');
  assert.equal(limiter.isBlocked('ip-2', 400), false);
});
