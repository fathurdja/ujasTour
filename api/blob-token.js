import { handleUpload } from '@vercel/blob/client';
import { isAuthorized, readJsonBody } from './_auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({
      error: 'BLOB_READ_WRITE_TOKEN belum tersedia di server.',
    });
  }

  try {
    const body = await readJsonBody(req);

    if (body?.type === 'blob.generate-client-token' && !isAuthorized(req)) {
      return res.status(401).json({ error: 'Autentikasi admin diperlukan untuk upload media.' });
    }

    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async () => {
        return {
          allowedContentTypes: [
            'image/jpeg',
            'image/png',
            'image/webp',
            'image/gif',
            'image/avif',
            'video/mp4',
            'video/webm',
            'video/quicktime',
            'video/x-matroska',
            'application/pdf',
          ],
          maximumSizeInBytes: 250 * 1024 * 1024,
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({
            app: 'ujastour-cms',
          }),
        };
      },
      onUploadCompleted: async () => {
        // Upload selesai ke Vercel Blob CDN
      },
    });

    return res.status(200).json(jsonResponse);
  } catch (err) {
    return res.status(400).json({ error: err?.message || 'Upload token failed' });
  }
}
