import { createContext, useContext, useEffect, useState } from 'react';
import {
  PACKAGES,
  NEWS_ARTICLES,
  INITIAL_ARTICLES,
  INITIAL_GROUP_DOCS,
  INITIAL_METRICS,
  VIDEO_TESTIMONIALS,
} from '../data/ujastourData';

const STORAGE_KEY = 'ujastour_cms_v2';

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

function loadInitialState() {
  if (typeof window === 'undefined') {
    return getDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState();
    }
    const parsed = JSON.parse(raw);
    return {
      packages: Array.isArray(parsed.packages) && parsed.packages.length ? parsed.packages : PACKAGES,
      metrics: parsed.metrics || INITIAL_METRICS,
      news: Array.isArray(parsed.news) ? parsed.news : NEWS_ARTICLES,
      articles: Array.isArray(parsed.articles) ? parsed.articles : INITIAL_ARTICLES,
      groupDocs: Array.isArray(parsed.groupDocs) ? parsed.groupDocs : INITIAL_GROUP_DOCS,
      videoTestimonials:
        Array.isArray(parsed.videoTestimonials) && parsed.videoTestimonials.length
          ? parsed.videoTestimonials
          : VIDEO_TESTIMONIALS,
    };
  } catch {
    return getDefaultState();
  }
}

export function compressImageFile(file, maxWidth = 960, quality = 0.78) {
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

export function UjasContentProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      const serializable = {
        ...state,
        // Strip transient blob: URLs before saving to localStorage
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

  const addNews = (item) => {
    setState((prev) => ({
      ...prev,
      news: [{ ...item, id: `news-${Date.now()}` }, ...prev.news],
    }));
  };

  const deleteNews = (id) => {
    setState((prev) => ({
      ...prev,
      news: prev.news.filter((n) => n.id !== id),
    }));
  };

  const addArticle = (item) => {
    setState((prev) => ({
      ...prev,
      articles: [{ ...item, id: `art-${Date.now()}` }, ...prev.articles],
    }));
  };

  const deleteArticle = (id) => {
    setState((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== id),
    }));
  };

  const addGroupDoc = (group) => {
    setState((prev) => ({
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
    setState((prev) => ({
      ...prev,
      groupDocs: prev.groupDocs.filter((g) => g.id !== id),
    }));
  };

  const updatePackage = (id, patch) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const addPackage = (newPkg) => {
    setState((prev) => ({
      ...prev,
      packages: [...prev.packages, { ...newPkg, id: `pkg-${Date.now()}` }],
    }));
  };

  const deletePackage = (id) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.filter((p) => p.id !== id),
    }));
  };

  const updateMetrics = (patch) => {
    setState((prev) => ({
      ...prev,
      metrics: { ...prev.metrics, ...patch },
    }));
  };

  const addVideoTestimonial = (item) => {
    setState((prev) => ({
      ...prev,
      videoTestimonials: [{ ...item, id: `vid-${Date.now()}` }, ...prev.videoTestimonials],
    }));
  };

  const deleteVideoTestimonial = (id) => {
    setState((prev) => ({
      ...prev,
      videoTestimonials: prev.videoTestimonials.filter((v) => v.id !== id),
    }));
  };

  const resetToDefaults = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setState(getDefaultState());
  };

  return (
    <UjasContentContext.Provider
      value={{
        ...state,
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
