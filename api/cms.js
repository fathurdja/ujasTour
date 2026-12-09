import { list, put } from '@vercel/blob';
import { isAuthorized, readJsonBody } from './_auth.js';

const CMS_STATE_PATH = 'cms/ujastour-state.json';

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
      const { blobs } = await list({ prefix: CMS_STATE_PATH, limit: 5 });
      const match = blobs.find((b) => b.pathname === CMS_STATE_PATH) || blobs[0];

      if (!match) {
        return res.status(200).json({
          connected: true,
          seeded: false,
          state: null,
        });
      }

      const stateResp = await fetch(`${match.url}?t=${Date.now()}`, {
        cache: 'no-store',
      });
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

      const payloadToStore = {
        ...nextState,
        updatedAt: new Date().toISOString(),
      };

      const blob = await put(CMS_STATE_PATH, JSON.stringify(payloadToStore), {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
        cacheControlMaxAge: 0,
      });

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
