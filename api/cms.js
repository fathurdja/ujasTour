import { del, list, put } from '@vercel/blob';
import { isAuthorized, readJsonBody } from './_auth.js';

const CMS_PREFIX = 'cms/';

function pickLatestBlob(blobs = []) {
  if (!blobs.length) return null;
  return [...blobs].sort((a, b) => {
    const tA = new Date(a.uploadedAt || 0).getTime();
    const tB = new Date(b.uploadedAt || 0).getTime();
    if (tB !== tA) return tB - tA;
    return String(b.pathname).localeCompare(String(a.pathname));
  })[0];
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({
      connected: false,
      error: 'BLOB_READ_WRITE_TOKEN belum dikonfigurasi pada environment Vercel.',
    });
  }

  try {
    if (req.method === 'GET') {
      const { blobs } = await list({ prefix: CMS_PREFIX, limit: 25 });
      const match = pickLatestBlob(blobs);

      if (!match) {
        return res.status(200).json({
          connected: true,
          seeded: false,
          state: null,
        });
      }

      const stateResp = await fetch(match.url, { cache: 'no-store' });
      if (!stateResp.ok) {
        return res.status(200).json({
          connected: true,
          seeded: false,
          state: null,
        });
      }
      const parsed = await stateResp.json();
      return res.status(200).json({
        connected: true,
        seeded: true,
        updatedAt: parsed.updatedAt || match.uploadedAt,
        blobUrl: match.url,
        state: parsed,
      });
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: 'Akses admin tidak valid.' });
      }

      const body = await readJsonBody(req);
      const nextState = body?.state || body;

      if (!nextState || typeof nextState !== 'object') {
        return res.status(400).json({ error: 'Payload state CMS tidak valid.' });
      }

      const now = Date.now();
      const payloadToStore = {
        ...nextState,
        updatedAt: new Date(now).toISOString(),
      };

      const { blobs: existingBlobs } = await list({ prefix: CMS_PREFIX, limit: 50 });
      const blob = await put(`${CMS_PREFIX}state-${now}.json`, JSON.stringify(payloadToStore), {
        access: 'public',
        addRandomSuffix: true,
        contentType: 'application/json',
        cacheControlMaxAge: 0,
      });

      const oldUrls = existingBlobs.map((b) => b.url).filter((u) => u && u !== blob.url);
      if (oldUrls.length > 0) {
        del(oldUrls).catch(() => {});
      }

      return res.status(200).json({
        ok: true,
        connected: true,
        updatedAt: payloadToStore.updatedAt,
        blobUrl: blob.url,
      });
    }

    res.setHeader('Allow', 'GET, POST, PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({
      connected: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      error: err?.message || 'Internal storage error',
    });
  }
}
