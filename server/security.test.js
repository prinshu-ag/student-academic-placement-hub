const test = require('node:test');
const assert = require('node:assert/strict');
const { readSession, cookieOptions, requireTrustedOrigin, authThrottle } = require('./middleware/security');
function response() { return { code: 200, status(code) { this.code = code; return this; }, json() {}, set() {} }; }
test('session cookie extracts one unambiguous token', () => {
  assert.equal(readSession({ headers: { cookie: 'other=1; student_hub_session=abc' } }), 'abc');
  assert.equal(readSession({ headers: { cookie: 'student_hub_session=a; student_hub_session=b' } }), null);
  assert.equal(readSession({ headers: {} }), null);
  assert.equal(cookieOptions().httpOnly, true);
  assert.equal(cookieOptions().sameSite, 'lax');
});
test('write requests require the configured origin', () => {
  const guard = requireTrustedOrigin('https://app.example.com');
  let passed = false;
  const res = response();
  guard({ method: 'POST', get: () => 'https://other.example.com' }, res, () => { passed = true; });
  assert.equal(res.code, 403); assert.equal(passed, false);
  guard({ method: 'POST', get: () => 'https://app.example.com' }, response(), () => { passed = true; });
  assert.equal(passed, true);
});
test('auth throttling blocks excess attempts and resets after window', () => {
  let time = 1, calls = 0;
  const guard = authThrottle({ limit: 2, windowMs: 100, now: () => time });
  const req = { ip: '127.0.0.1' }, next = () => { calls++; };
  guard(req, response(), next); guard(req, response(), next);
  const res = response(); guard(req, res, next);
  assert.equal(res.code, 429); assert.equal(calls, 2);
  time += 101; guard(req, response(), next); assert.equal(calls, 3);
});
