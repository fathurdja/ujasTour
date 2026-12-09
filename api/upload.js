import { put } from '@vercel/blob';
import { isAuthorized, readRawBody } from './_auth.js';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({
      error: 'BLOB_READ_WRITE_TOKEN belum dikonfigurasi pada server.',
    });
  }

  if (!isAuthorized(req)) {
    return res.status(401).json({ error: 'Autentikasi admin tidak valid.' });
  }

  try {
    const rawUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const filename = rawUrl.searchParams.get('filename') || `media-${Date.now()}.bin`;
    const folder = (rawUrl.searchParams.get('folder') || 'uploads').replace(/[^a-zA-Z0-9/_-]/g, '');
    const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '-');
    const pathname = `${folder}/${safeName}`;

    const buffer = await readRawBody(req);
    if (!buffer.length) {
      return res.status(400).json({ error: 'File kosong.' });
    }

    const blob = await put(pathname, buffer, {
      access: 'public',
      addRandomSuffix: true,
      contentType: req.headers['content-type'] || 'application/octet-stream',
    });

    return res.status(200).json({
      ok: true,
      url: blob.url,
      pathname: blob.pathname,
      contentType: blob.contentType,
    });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Upload gagal.' });
  }
}
