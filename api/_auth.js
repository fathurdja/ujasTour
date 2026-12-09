export function getExpectedAdminPass() {
  return process.env.ADMIN_PASS || process.env.VITE_ADMIN_PASS || 'UJAS2026NYATA';
}

export function isAuthorized(req) {
  const expected = getExpectedAdminPass();
  const headerToken = req.headers['x-admin-token'];
  const authHeader = req.headers['authorization'];
  if (typeof headerToken === 'string' && headerToken === expected) {
    return true;
  }
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim() === expected;
  }
  return false;
}

export async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body);
  }
  const raw = await readRawBody(req);
  if (!raw.length) return {};
  return JSON.parse(raw.toString('utf8'));
}
