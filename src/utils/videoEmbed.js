/**
 * Parse a YouTube, Instagram, TikTok, or direct video URL into an embeddable player descriptor.
 */
export function parseVideoUrl(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!url) return { platform: 'none', embedUrl: null, originalUrl: '' };

  // Direct MP4/WebM/MOV video (including Vercel Blob CDN URLs or local blob preview)
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url) || url.startsWith('blob:')) {
    return { platform: 'video', embedUrl: url, originalUrl: url };
  }

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    // YouTube patterns
    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (id) {
        return {
          platform: 'youtube',
          videoId: id,
          embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`,
          thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
          originalUrl: url,
        };
      }
    }

    if (host.includes('youtube.com')) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      let id = parsed.searchParams.get('v');
      if (!id && (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live')) {
        id = parts[1];
      }
      if (id) {
        return {
          platform: 'youtube',
          videoId: id,
          embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`,
          thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
          originalUrl: url,
        };
      }
    }

    // Instagram patterns (/reel/CODE, /p/CODE, /tv/CODE)
    if (host.includes('instagram.com')) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      const kind = parts[0];
      const code = parts[1];
      if ((kind === 'reel' || kind === 'p' || kind === 'tv') && code) {
        return {
          platform: 'instagram',
          shortcode: code,
          embedUrl: `https://www.instagram.com/${kind}/${code}/embed/`,
          originalUrl: url,
        };
      }
    }

    // TikTok patterns (/@user/video/ID, /embed/v2/ID, or shortlinks vt.tiktok.com / vm.tiktok.com)
    if (host.includes('tiktok.com')) {
      const match = parsed.pathname.match(/\/video\/(\d+)/);
      const videoId = match?.[1] || null;
      if (videoId) {
        return {
          platform: 'tiktok',
          videoId,
          embedUrl: `https://www.tiktok.com/embed/v2/${videoId}`,
          originalUrl: url,
        };
      }
      return {
        platform: 'tiktok',
        videoId: null,
        embedUrl: null,
        originalUrl: url,
      };
    }
  } catch {
    return { platform: 'external', embedUrl: null, originalUrl: url };
  }

  return { platform: 'external', embedUrl: null, originalUrl: url };
}
