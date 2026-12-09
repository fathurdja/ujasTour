import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { upload as blobClientUpload } from '@vercel/blob/client';
import {
  PACKAGES,
  NEWS_ARTICLES,
  INITIAL_ARTICLES,
  INITIAL_GROUP_DOCS,
  INITIAL_METRICS,
  VIDEO_TESTIMONIALS,
} from '../data/ujastourData';

const STORAGE_KEY = 'ujastour_cms_v2';
export const ADMIN_TOKEN_SESSION_KEY = 'ujastour_admin_token';

const UjasContentContext = createContext(null);

function getDefaultState() {
  return {
    packages: PACKAGES,
    metrics: INITIAL_METRICS,
    news: NEWS_ARTICLES,
    articles: INITIAL_ARTICLES,
    groupDocs: INITIAL_GROUP_DOCS,
    videoTestimonials: VIDEO_TESTIMONIALS,
  };
}

function normalizeState(parsed) {
  const newsDefaultImg = Object.fromEntries(NEWS_ARTICLES.map((n) => [n.id, n.coverImage]));
  const artDefaultImg = Object.fromEntries(INITIAL_ARTICLES.map((a) => [a.id, a.coverImage]));
  const grpDefaultPhotos = Object.fromEntries(INITIAL_GROUP_DOCS.map((g) => [g.id, g.photos]));

  const resolvedNews = (Array.isArray(parsed?.news) ? parsed.news : NEWS_ARTICLES).map((n) => ({
    ...n,
    coverImage:
      n.coverImage && (n.coverImage.startsWith('http') || n.coverImage.startsWith('data:'))
        ? n.coverImage
        : newsDefaultImg[n.id] || n.coverImage,
  }));

  const resolvedArticles = (Array.isArray(parsed?.articles) ? parsed.articles : INITIAL_ARTICLES).map(
    (a) => ({
      ...a,
      coverImage:
        a.coverImage && (a.coverImage.startsWith('http') || a.coverImage.startsWith('data:'))
          ? a.coverImage
          : artDefaultImg[a.id] || a.coverImage,
    }),
  );

  const resolvedGroups = (Array.isArray(parsed?.groupDocs) ? parsed.groupDocs : INITIAL_GROUP_DOCS).map(
    (g) => ({
      ...g,
      photos:
        Array.isArray(g.photos) &&
        g.photos.length > 0 &&
        g.photos.every((p) => p.url && (p.url.startsWith('http') || p.url.startsWith('data:')))
          ? g.photos
          : grpDefaultPhotos[g.id] || g.photos || [],
    }),
  );

  return {
    packages: Array.isArray(parsed?.packages) && parsed.packages.length ? parsed.packages : PACKAGES,
    metrics: parsed?.metrics || INITIAL_METRICS,
    news: resolvedNews,
    articles: resolvedArticles,
    groupDocs: resolvedGroups,
    videoTestimonials:
      Array.isArray(parsed?.videoTestimonials) && parsed.videoTestimonials.length
        ? parsed.videoTestimonials
        : VIDEO_TESTIMONIALS,
  };
}

function loadLocalFallbackState() {
  if (typeof window === 'undefined') {
    return getDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState();
    }
    return normalizeState(JSON.parse(raw));
  } catch {
    return getDefaultState();
  }
}

export function compressImageFile(file, maxWidth = 1280, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(ev.target.result);
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getSessionAdminToken() {
  if (typeof window === 'undefined') return '';
  return window.sessionStorage.getItem(ADMIN_TOKEN_SESSION_KEY) || '';
}

export function UjasContentProvider({ children }) {
  const [state, setState] = useState(loadLocalFallbackState);
  const [storageStatus, setStorageStatus] = useState('checking'); // 'checking' | 'connected' | 'local'
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const syncTimerRef = useRef(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Hydrate shared state from Vercel Blob CMS API on load
  useEffect(() => {
    let cancelled = false;
    async function hydrateFromCloud() {
      try {
        const resp = await fetch('/api/cms', { cache: 'no-store' });
        if (!resp.ok) {
          if (!cancelled) setStorageStatus('local');
          return;
        }
        const data = await resp.json();
        if (cancelled) return;
        if (data?.connected) {
          setStorageStatus('connected');
          if (data.updatedAt) setLastSyncedAt(data.updatedAt);
          if (data.seeded && data.state) {
            setState(normalizeState(data.state));
          }
        } else {
          setStorageStatus('local');
        }
      } catch {
        if (!cancelled) setStorageStatus('local');
      }
    }
    hydrateFromCloud();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist local cache immediately on every change
  useEffect(() => {
    try {
      const serializable = {
        ...state,
        groupDocs: state.groupDocs.map((g) => ({
          ...g,
          videos: (g.videos || []).filter((v) => !String(v.url || '').startsWith('blob:')),
        })),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore quota exceeded gracefully
    }
  }, [state]);

  const pushStateToCloud = useCallback(async (nextState) => {
    const token = getSessionAdminToken();
    if (!token) return false;

    const cleanState = {
      ...nextState,
      groupDocs: nextState.groupDocs.map((g) => ({
        ...g,
        videos: (g.videos || []).filter((v) => !String(v.url || '').startsWith('blob:')),
      })),
    };

    setSyncStatus('saving');
    try {
      const resp = await fetch('/api/cms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token,
        },
        body: JSON.stringify({ state: cleanState }),
      });
      if (!resp.ok) {
        setSyncStatus('error');
        return false;
      }
      const data = await resp.json();
      setStorageStatus('connected');
      setSyncStatus('saved');
      setLastSyncedAt(data.updatedAt || new Date().toISOString());
      return true;
    } catch {
      setSyncStatus('error');
      return false;
    }
  }, []);

  const scheduleCloudSync = useCallback(
    (nextState, immediate = false) => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      if (immediate) {
        pushStateToCloud(nextState);
      } else {
        syncTimerRef.current = setTimeout(() => {
          pushStateToCloud(stateRef.current);
        }, 650);
      }
    },
    [pushStateToCloud],
  );

  /**
   * Upload image or video file directly to Vercel Blob CDN when connected,
   * falling back safely to compressed dataURL (image) or local object URL (video) if offline.
   */
  const uploadMediaFile = useCallback(async (file, folder = 'media') => {
    const token = getSessionAdminToken();
    const safeFileName = (file?.name || `file-${Date.now()}`).replace(/[^a-zA-Z0-9._-]/g, '-');
    const pathname = `${folder}/${safeFileName}`;

    if (token) {
      // 1. Primary path: Direct browser -> Vercel Blob client upload (supports videos & large brochures)
      try {
        const blob = await blobClientUpload(pathname, file, {
          access: 'public',
          handleUploadUrl: '/api/blob-token',
          headers: {
            'x-admin-token': token,
          },
        });
        setStorageStatus('connected');
        return { url: blob.url, source: 'vercel-blob' };
      } catch {
        // 2. Fallback path: Direct upload via serverless /api/upload for smaller files (< 4.5 MB)
        if (file.size <= 4.2 * 1024 * 1024) {
          try {
            const resp = await fetch(
              `/api/upload?filename=${encodeURIComponent(safeFileName)}&folder=${encodeURIComponent(folder)}`,
              {
                method: 'POST',
                headers: {
                  'x-admin-token': token,
                  'Content-Type': file.type || 'application/octet-stream',
                },
                body: file,
              },
            );
            if (resp.ok) {
              const data = await resp.json();
              if (data?.url) {
                setStorageStatus('connected');
                return { url: data.url, source: 'vercel-blob' };
              }
            }
          } catch {
            // Ignore and fall back to local preview below
          }
        }
      }
    }

    // Offline / local dev fallback
    if (file.type.startsWith('image/')) {
      const dataUrl = await compressImageFile(file, 1280, 0.84);
      return { url: dataUrl, source: 'local-fallback' };
    }
    return { url: URL.createObjectURL(file), source: 'local-blob' };
  }, []);

  const updateAndSync = useCallback(
    (updater, immediate = true) => {
      setState((prev) => {
        const next = updater(prev);
        scheduleCloudSync(next, immediate);
        return next;
      });
    },
    [scheduleCloudSync],
  );

  const addNews = (item) => {
    updateAndSync((prev) => ({
      ...prev,
      news: [{ ...item, id: `news-${Date.now()}` }, ...prev.news],
    }));
  };

  const deleteNews = (id) => {
    updateAndSync((prev) => ({
      ...prev,
      news: prev.news.filter((n) => n.id !== id),
    }));
  };

  const addArticle = (item) => {
    updateAndSync((prev) => ({
      ...prev,
      articles: [{ ...item, id: `art-${Date.now()}` }, ...prev.articles],
    }));
  };

  const deleteArticle = (id) => {
    updateAndSync((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== id),
    }));
  };

  const addGroupDoc = (group) => {
    updateAndSync((prev) => ({
      ...prev,
      groupDocs: [{ ...group, id: `grp-${Date.now()}` }, ...prev.groupDocs],
      metrics: group.incrementMetrics
        ? {
            ...prev.metrics,
            totalJamaah: prev.metrics.totalJamaah + Number(group.jamaahCount || 0),
            totalGroups: prev.metrics.totalGroups + 1,
          }
        : prev.metrics,
    }));
  };

  const deleteGroupDoc = (id) => {
    updateAndSync((prev) => ({
      ...prev,
      groupDocs: prev.groupDocs.filter((g) => g.id !== id),
    }));
  };

  const updatePackage = (id, patch, immediate = false) => {
    updateAndSync(
      (prev) => ({
        ...prev,
        packages: prev.packages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }),
      immediate,
    );
  };

  const addPackage = (newPkg) => {
    updateAndSync((prev) => ({
      ...prev,
      packages: [...prev.packages, { ...newPkg, id: newPkg.id || `pkg-${Date.now()}` }],
    }));
  };

  const deletePackage = (id) => {
    updateAndSync((prev) => ({
      ...prev,
      packages: prev.packages.filter((p) => p.id !== id),
    }));
  };

  const updateMetrics = (patch) => {
    updateAndSync((prev) => ({
      ...prev,
      metrics: { ...prev.metrics, ...patch },
    }));
  };

  const addVideoTestimonial = (item) => {
    updateAndSync((prev) => ({
      ...prev,
      videoTestimonials: [{ ...item, id: `vid-${Date.now()}` }, ...prev.videoTestimonials],
    }));
  };

  const deleteVideoTestimonial = (id) => {
    updateAndSync((prev) => ({
      ...prev,
      videoTestimonials: prev.videoTestimonials.filter((v) => v.id !== id),
    }));
  };

  const resetToDefaults = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    const defaults = getDefaultState();
    setState(defaults);
    pushStateToCloud(defaults);
  };

  return (
    <UjasContentContext.Provider
      value={{
        ...state,
        storageStatus,
        syncStatus,
        lastSyncedAt,
        uploadMediaFile,
        syncNow: () => pushStateToCloud(stateRef.current),
        addNews,
        deleteNews,
        addArticle,
        deleteArticle,
        addGroupDoc,
        deleteGroupDoc,
        updatePackage,
        addPackage,
        deletePackage,
        updateMetrics,
        addVideoTestimonial,
        deleteVideoTestimonial,
        resetToDefaults,
      }}
    >
      {children}
    </UjasContentContext.Provider>
  );
}

export function useUjasContent() {
  const ctx = useContext(UjasContentContext);
  if (!ctx) {
    throw new Error('useUjasContent must be used inside UjasContentProvider');
  }
  return ctx;
}
