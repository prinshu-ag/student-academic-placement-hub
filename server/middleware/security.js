// Browser sessions, CSRF checks and bounded per-IP authentication throttling.
const COOKIE_NAME = 'student_hub_session';
const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api',
});
const issueSession = (res, token) => res.cookie(COOKIE_NAME, token, {
  ...cookieOptions(), maxAge: 60 * 60 * 1000,
});
const clearSession = (res) => res.clearCookie(COOKIE_NAME, cookieOptions());
const readSession = (req) => {
  const parts = (req.headers.cookie || '').split(';');
  const cookies = parts.map(p => p.trim()).filter(p => p.startsWith(COOKIE_NAME + '='));
  if (cookies.length !== 1) return null;
  return cookies[0].slice(COOKIE_NAME.length + 1);
};
const requireTrustedOrigin = (origin) => (req, res, next) => {
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.get('Origin') !== origin) {
    return res.status(403).json({ success: false, message: 'Untrusted request origin.' });
  }
  next();
};
const authThrottle = ({ limit = 10, windowMs = 15 * 60 * 1000, maxEntries = 10000, now = Date.now } = {}) => {
  const attempts = new Map();
  let nextSweep = 0;
  return (req, res, next) => {
    const time = now();
    if (time >= nextSweep) {
      for (const [key, entry] of attempts) if (entry.until <= time) attempts.delete(key);
      nextSweep = time + windowMs;
    }
    const key = req.ip;
    let entry = attempts.get(key);
    if (!entry || entry.until <= time) {
      if (!entry && attempts.size >= maxEntries) {
        return res.status(429).json({ success: false, message: 'Too many requests. Try again later.' });
      }
      entry = { count: 0, until: time + windowMs };
      attempts.set(key, entry);
    }
    if (entry.count >= limit) {
      res.set('Retry-After', String(Math.ceil((entry.until - time) / 1000)));
      return res.status(429).json({ success: false, message: 'Too many authentication attempts. Try again later.' });
    }
    entry.count++;
    next();
  };
};
module.exports = { issueSession, clearSession, readSession, cookieOptions, requireTrustedOrigin, authThrottle };
