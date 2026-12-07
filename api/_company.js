// Company HQ integration — same contract as every app (COMPANY_INTEGRATION.md §2).
// COMPANY_API_KEYS = "keyId:sha256hex:scope|scope;…". Only hashes live here.
import crypto from 'node:crypto';

const SHA256_HEX = /^[0-9a-f]{64}$/;
const RATE_LIMIT_PER_MINUTE = 60;
const hits = new Map();

export function sha256Hex(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function parseCompanyKeys(raw) {
  if (!raw) return [];
  const keys = [];
  for (const entry of raw.split(';').map((e) => e.trim()).filter(Boolean)) {
    // Scopes contain ":" themselves (status:read), so only the first two colons separate fields.
    const [keyId, hash, ...rest] = entry.split(':');
    if (!keyId || !hash || !SHA256_HEX.test(hash.toLowerCase())) {
      console.error('[company-api] ignoring malformed key entry', { keyId: keyId || '?' });
      continue;
    }
    keys.push({ keyId, hash: Buffer.from(hash.toLowerCase(), 'hex'), scopes: new Set(rest.join(':').split('|').filter(Boolean)) });
  }
  return keys;
}

function rateLimited(keyId, now) {
  const slot = hits.get(keyId);
  if (!slot || now - slot.windowStart >= 60_000) {
    hits.set(keyId, { windowStart: now, count: 1 });
    return false;
  }
  slot.count += 1;
  return slot.count > RATE_LIMIT_PER_MINUTE;
}

/** Returns { keyId } or { status, code, message }. */
export function authenticateCompany(authorization, scope, env = process.env, now = Date.now()) {
  const keys = parseCompanyKeys(env.COMPANY_API_KEYS);
  if (!env.COMPANY_APP_ID || keys.length === 0) return { status: 503, code: 'not_configured', message: 'Company integration is not configured.' };

  const header = String(authorization || '');
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) return { status: 401, code: 'unauthorized', message: 'Missing bearer token.' };

  const tokenApp = /^bfai_([a-z0-9-]+)_/.exec(token)?.[1];
  if (tokenApp && tokenApp !== env.COMPANY_APP_ID) return { status: 403, code: 'wrong_app', message: 'This token belongs to another app.' };

  const presented = Buffer.from(sha256Hex(token), 'hex');
  let match;
  for (const key of keys) {
    if (crypto.timingSafeEqual(presented, key.hash) && !match) match = key;
  }
  if (!match) return { status: 401, code: 'unauthorized', message: 'Invalid token.' };
  if (!match.scopes.has(scope)) return { status: 403, code: 'forbidden', message: `Token lacks the ${scope} scope.` };
  if (rateLimited(match.keyId, now)) return { status: 429, code: 'rate_limited', message: 'Too many requests. Limit is 60 per minute.' };
  return { keyId: match.keyId };
}
