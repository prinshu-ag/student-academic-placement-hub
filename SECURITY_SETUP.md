# Security setup and migration

Before deployment:
- Replace `JWT_SECRET` with a cryptographically random value (e.g. `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`). Rotate it when migrating to invalidate old bearer tokens.
- Set `ADMIN_EMAIL` to your chosen existing administrator email (if migrating) and `ADMIN_PASSWORD` to a new unique password (16+ characters, <=72 UTF-8 bytes). On startup the configured admin is created or its hash is rotated. Without both variables, admin login is disabled. Remove or reset any previously published demo student account using trusted database administration; never reuse a published password. Do not commit these values.
- Set `CLIENT_URL` to the exact frontend origin, without a trailing slash. The production frontend and API must be same-site (e.g. app.example.com and api.example.com, both HTTPS) because cookies use SameSite=Lax. For local development use localhost for both. Set NODE_ENV=production in HTTPS deployments. Host-only cookies, no bearer tokens in browser storage.
- If behind a known reverse proxy, set TRUST_PROXY_HOPS to the exact trusted hop count; do not trust arbitrary forwarded headers. Rate limits are in-memory, per instance and per IP; use distributed limits at the gateway for multi-instance deployments.
- Browser clients must send credentials and the configured Origin for all writes. API testing tools such as curl must supply the permitted Origin and retain cookies.
- Existing student accounts can still sign in; new registrations require 12+ characters. Rotate old demo passwords. Do not deploy real student records as demo data.
- Logout clears the browser cookie, but an already stolen JWT can remain usable until expiration (one hour); secret rotation revokes all outstanding JWTs. A production system should add server-side session revocation and MFA.
- Rotate any secrets ever committed to history separately; this PR does not rewrite Git history or alter hosted settings.

Run `npm test` in server and `npm run build` in client, then manually verify register/login, reload, logout, academic CRUD and admin access against a test database, not production. See `node --test security.test.js` for middleware regression tests.
