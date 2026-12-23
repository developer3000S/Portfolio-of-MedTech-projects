import crypto from 'node:crypto';

export interface AdminCredentials {
  email: string;
  password: string;
}

export interface SessionRecord {
  email: string;
  createdAt: number;
  expiresAt: number;
}

export const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_FAILURES = 10;

function digestSecret(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

export function safeStringEqual(a: string, b: string): boolean {
  const hashA = digestSecret(a);
  const hashB = digestSecret(b);
  return crypto.timingSafeEqual(hashA, hashB);
}

function normalizeEnvValue(raw: string | undefined): string {
  const withoutCr = (raw ?? '').replace(/\r$/, '');
  if (
    withoutCr.length >= 2 &&
    ((withoutCr.startsWith('"') && withoutCr.endsWith('"')) ||
      (withoutCr.startsWith("'") && withoutCr.endsWith("'")))
  ) {
    return withoutCr.slice(1, -1);
  }
  return withoutCr;
}

export function getConfiguredAdminCredentials(
  env: NodeJS.ProcessEnv = process.env,
): AdminCredentials | null {
  const email = normalizeEnvValue(env.ADMIN_EMAIL).trim();
  const password = normalizeEnvValue(env.ADMIN_PASSWORD);
  if (!email || !password) {
    return null;
  }
  return { email, password };
}

export function verifyAdminCredentials(
  submittedEmail: string,
  submittedPassword: string,
  configured: AdminCredentials,
): boolean {
  const emailOk = safeStringEqual(
    submittedEmail.trim().toLowerCase(),
    configured.email.trim().toLowerCase(),
  );
  const passwordOk = safeStringEqual(submittedPassword, configured.password);
  return emailOk && passwordOk;
}

export function extractBearerToken(headerValue: string | undefined): string | null {
  if (!headerValue) return null;
  const match = /^Bearer\s+(\S+)$/i.exec(headerValue.trim());
  return match ? match[1] : null;
}

export class AdminSessionStore {
  private readonly sessions = new Map<string, SessionRecord>();
  private readonly ttlMs: number;

  constructor(ttlMs: number = SESSION_TTL_MS) {
    this.ttlMs = ttlMs;
  }

  create(email: string, now: number = Date.now()): { token: string; session: SessionRecord } {
    this.prune(now);
    const token = crypto.randomBytes(32).toString('base64url');
    const session: SessionRecord = {
      email,
      createdAt: now,
      expiresAt: now + this.ttlMs,
    };
    this.sessions.set(token, session);
    return { token, session };
  }

  verify(token: string | null, now: number = Date.now()): SessionRecord | null {
    if (!token) return null;
    const session = this.sessions.get(token);
    if (!session) return null;
    if (session.expiresAt <= now) {
      this.sessions.delete(token);
      return null;
    }
    return session;
  }

  revoke(token: string | null): void {
    if (!token) return;
    this.sessions.delete(token);
  }

  prune(now: number = Date.now()): void {
    for (const [token, session] of this.sessions.entries()) {
      if (session.expiresAt <= now) {
        this.sessions.delete(token);
      }
    }
  }
}

interface FailureBucket {
  count: number;
  resetAt: number;
}

export class LoginRateLimiter {
  private readonly buckets = new Map<string, FailureBucket>();
  private readonly maxFailures: number;
  private readonly windowMs: number;

  constructor(
    maxFailures: number = RATE_LIMIT_MAX_FAILURES,
    windowMs: number = RATE_LIMIT_WINDOW_MS,
  ) {
    this.maxFailures = maxFailures;
    this.windowMs = windowMs;
  }

  isBlocked(key: string, now: number = Date.now()): boolean {
    const bucket = this.buckets.get(key);
    if (!bucket) return false;
    if (bucket.resetAt <= now) {
      this.buckets.delete(key);
      return false;
    }
    return bucket.count >= this.maxFailures;
  }

  recordFailure(key: string, now: number = Date.now()): void {
    const bucket = this.buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      this.buckets.set(key, { count: 1, resetAt: now + this.windowMs });
      return;
    }
    bucket.count += 1;
  }

  reset(key: string): void {
    this.buckets.delete(key);
  }
}
