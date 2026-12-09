import { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Newspaper,
  BookOpen,
  Package,
  Users,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  RotateCcw,
  Save,
  Video,
  Image as ImageIcon,
  Globe,
  FolderUp,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  X,
  Play,
  Cloud,
  RefreshCw,
} from 'lucide-react';
import {
  ADMIN_TOKEN_SESSION_KEY,
  useUjasContent,
} from '../../context/UjasContentContext';
import { BrandLogo } from '../shared/BrandMark';
import { parseVideoUrl } from '../../utils/videoEmbed';

const AUTH_SESSION_KEY = 'ujastour_admin_auth';
const ADMIN_USER = import.meta.env.VITE_ADMIN_USER || 'admin@ujastour.id';
const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || 'UJAS2026NYATA';

const ADMIN_TABS = [
  { id: 'groups', label: 'Dokumentasi Grup (Foto & Video)', icon: Camera },
  { id: 'videos', label: 'Testimoni Video (YT / IG / TikTok)', icon: Video },
  { id: 'news', label: 'Post Berita', icon: Newspaper },
  { id: 'articles', label: 'Post Artikel', icon: BookOpen },
  { id: 'dynamic', label: 'Paket Umroh & Statistik Jamaah', icon: Package },
];

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif|bmp|avif)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|mkv|avi)$/i;

export function AdminDashboardView({ onBackToSite, onOpenPortal }) {
  const [authenticated, setAuthenticated] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true' &&
      Boolean(window.sessionStorage.getItem(ADMIN_TOKEN_SESSION_KEY))
    );
  });
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');

  const {
    packages,
    metrics,
    news,
    articles,
    groupDocs,
    videoTestimonials,
    storageStatus,
    syncStatus,
    uploadMediaFile,
    syncNow,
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
  } = useUjasContent();

  const [activeTab, setActiveTab] = useState('groups');
  const [toast, setToast] = useState('');
  const [uploadingState, setUploadingState] = useState('');

  // Group Documentation Form State
  const [groupForm, setGroupForm] = useState({
    groupCode: '',
    departureDate: '',
    jamaahCount: 45,
    programName: packages[0]?.title || 'Paket Umrah Bahagia',
    route: 'UPG – JED | MED – UPG',
    description: '',
    videoTitle: '',
    videoUrl: '',
    incrementMetrics: true,
  });
  const [groupPhotos, setGroupPhotos] = useState([]);
  const [groupLocalVideos, setGroupLocalVideos] = useState([]);
  const [folderSummary, setFolderSummary] = useState('');

  // News Form State
  const [newsForm, setNewsForm] = useState({
    title: '',
    category: 'Keberangkatan Akbar',
    date: '09 Desember 2026',
    location: 'Makassar',
    excerpt: '',
    content: '',
    coverImage: null,
  });

  // Article Form State
  const [articleForm, setArticleForm] = useState({
    title: '',
    category: 'Panduan Manasik',
    author: 'Tim Pembimbing UJAS TOUR',
    readTime: '4 Menit Baca',
    date: '09 Desember 2026',
    summary: '',
    content: '',
    coverImage: null,
  });

  // Dynamic Metrics Form State
  const [metricsForm, setMetricsForm] = useState(metrics);

  // Add New Package State
  const [newPkgForm, setNewPkgForm] = useState({
    title: '',
    category: 'Umrah',
    badge: 'Promo Baru',
    startingPriceLabel: 'Rp 31.000.000',
    startingPriceNum: 31000000,
    duration: '12 Hari',
    airline: 'Garuda Indonesia',
    route: 'UPG – JED',
    madinahHotel: '★★★ Setaraf',
    makkahHotel: '★★★★ Setaraf',
    brochureImage: null,
  });

  // Video Testimonial (YouTube / Instagram) Form State
  const [videoForm, setVideoForm] = useState({
    title: '',
    region: 'Makassar',
    duration: '1:30',
    videoUrl: '',
  });
  const detectedVideo = parseVideoUrl(videoForm.videoUrl);

  const handleAddVideoTestimonial = (e) => {
    e.preventDefault();
    addVideoTestimonial({
      title: videoForm.title,
      region: videoForm.region,
      duration: videoForm.duration,
      videoUrl: videoForm.videoUrl.trim(),
      youtubeSearchUrl: videoForm.videoUrl.trim(),
    });
    setVideoForm({ title: '', region: 'Makassar', duration: '1:30', videoUrl: '' });
    notify('Link video testimoni ditambahkan & siap diputar di website!');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginUser.trim() === ADMIN_USER && loginPass === ADMIN_PASS) {
      window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      window.sessionStorage.setItem(ADMIN_TOKEN_SESSION_KEY, loginPass);
      setAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Username atau kata sandi admin tidak valid.');
    }
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    window.sessionStorage.removeItem(ADMIN_TOKEN_SESSION_KEY);
    setAuthenticated(false);
    setLoginPass('');
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // Authentication Gate Screen
  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#1C1409] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-[#F9B405]/35 bg-[#261B0D] p-7 shadow-2xl sm:p-9">
          <div className="flex items-center justify-between">
            <BrandLogo />
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F9B405]/15 text-[#F9B405]">
              <Lock className="h-5 w-5" />
            </span>
          </div>

          <h1 className="mt-6 text-2xl font-extrabold">Login Panel Admin</h1>
          <p className="mt-1.5 text-xs leading-relaxed text-white/65">
            Akses terbatas untuk pengelola konten UJAS TOUR (upload dokumentasi grup, berita,
            artikel, dan pembaruan paket).
          </p>

          {loginError && (
            <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-300">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#F9B405]"
              >
                Username / Email Admin
              </label>
              <input
                id="admin-user"
                type="text"
                required
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="admin@ujastour.id"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#F9B405] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#F9B405]"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  id="admin-pass"
                  type={showPass ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 pr-11 text-sm text-white placeholder:text-white/35 focus:border-[#F9B405] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-[#F9B405]"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#F9B405] py-3.5 text-sm font-extrabold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white"
            >
              Masuk ke Dashboard Admin
            </button>
          </form>

          <button
            type="button"
            onClick={onBackToSite}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 py-2.5 text-xs font-semibold text-white/75 transition hover:border-[#F9B405] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Halaman Utama Website
          </button>
        </div>
      </div>
    );
  }

  const handleGroupPhotosUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingState(`Mengunggah ${files.length} foto ke Vercel Blob Storage...`);
    try {
      const uploaded = await Promise.all(
        files.map(async (file, i) => {
          const res = await uploadMediaFile(file, 'groups/photos');
          return {
            id: `ph-${Date.now()}-${i}`,
            url: res.url,
            caption: file.name,
          };
        })
      );
      setGroupPhotos((prev) => [...prev, ...uploaded]);
      notify(`${uploaded.length} foto grup diunggah ke storage.`);
    } finally {
      setUploadingState('');
    }
  };

  const handleGroupVideoFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingState(`Mengunggah ${files.length} video ke Vercel Blob Storage...`);
    try {
      const mapped = await Promise.all(
        files.map(async (file, i) => {
          const res = await uploadMediaFile(file, 'groups/videos');
          return {
            id: `vid-blob-${Date.now()}-${i}`,
            title: file.name,
            url: res.url,
            isLocalFile: res.source === 'local-blob',
          };
        })
      );
      setGroupLocalVideos((prev) => [...prev, ...mapped]);
      notify(`${mapped.length} file video berhasil diunggah.`);
    } finally {
      setUploadingState('');
    }
  };

  const handleGroupFolderUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const firstRel = files[0].webkitRelativePath || '';
    const folderName = firstRel.includes('/') ? firstRel.split('/')[0] : 'Folder Terpilih';
    const folderSlug = folderName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const imageFiles = files.filter(
      (f) => f.type.startsWith('image/') || IMAGE_EXT_RE.test(f.name)
    );
    const videoFiles = files.filter(
      (f) => f.type.startsWith('video/') || VIDEO_EXT_RE.test(f.name)
    );

    setUploadingState(
      `Mengunggah folder "${folderName}" (${imageFiles.length} foto, ${videoFiles.length} video) ke Vercel Blob...`
    );

    try {
      const uploadedImages = await Promise.all(
        imageFiles.map(async (file, idx) => {
          const res = await uploadMediaFile(file, `groups/${folderSlug}/photos`);
          return {
            id: `ph-dir-${Date.now()}-${idx}`,
            url: res.url,
            caption: file.webkitRelativePath || file.name,
          };
        })
      );

      const uploadedVideos = await Promise.all(
        videoFiles.map(async (file, idx) => {
          const res = await uploadMediaFile(file, `groups/${folderSlug}/videos`);
          return {
            id: `vid-dir-${Date.now()}-${idx}`,
            title: file.webkitRelativePath || file.name,
            url: res.url,
            isLocalFile: res.source === 'local-blob',
          };
        })
      );

      setGroupPhotos((prev) => [...prev, ...uploadedImages]);
      setGroupLocalVideos((prev) => [...prev, ...uploadedVideos]);
      if (!groupForm.groupCode.trim() && folderName) {
        setGroupForm((prev) => ({ ...prev, groupCode: folderName }));
      }
      setFolderSummary(
        `Folder "${folderName}" selesai diunggah ke storage: ${uploadedImages.length} Foto & ${uploadedVideos.length} Video.`
      );
      notify(`Folder "${folderName}" diunggah (${uploadedImages.length} foto, ${uploadedVideos.length} video)!`);
    } finally {
      setUploadingState('');
    }
  };

  const handleSubmitGroup = (e) => {
    e.preventDefault();
    const videos = [...groupLocalVideos];
    if (groupForm.videoUrl.trim()) {
      videos.push({
        id: `vid-url-${Date.now()}`,
        title: groupForm.videoTitle || `Video ${groupForm.groupCode}`,
        url: groupForm.videoUrl.trim(),
        isLocalFile: false,
      });
    }
    addGroupDoc({
      groupCode: groupForm.groupCode,
      departureDate: groupForm.departureDate,
      jamaahCount: Number(groupForm.jamaahCount || 0),
      programName: groupForm.programName,
      route: groupForm.route,
      description: groupForm.description,
      photos: groupPhotos,
      videos,
      incrementMetrics: groupForm.incrementMetrics,
    });
    if (groupForm.incrementMetrics) {
      setMetricsForm((prev) => ({
        ...prev,
        totalJamaah: prev.totalJamaah + Number(groupForm.jamaahCount || 0),
        totalGroups: prev.totalGroups + 1,
      }));
    }
    setGroupForm({
      ...groupForm,
      groupCode: '',
      departureDate: '',
      description: '',
      videoTitle: '',
      videoUrl: '',
    });
    setGroupPhotos([]);
    setGroupLocalVideos([]);
    setFolderSummary('');
    notify('Dokumentasi grup keberangkatan berhasil dipublikasikan ke Portal!');
  };

  const handleCoverUpload = async (e, setter, folder = 'covers') => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingState(`Mengunggah cover "${file.name}" ke storage...`);
    try {
      const res = await uploadMediaFile(file, folder);
      setter((prev) => ({ ...prev, coverImage: res.url }));
      notify('Gambar cover berhasil diunggah ke storage!');
    } finally {
      setUploadingState('');
    }
  };

  const handleSubmitNews = (e) => {
    e.preventDefault();
    addNews(newsForm);
    setNewsForm({
      title: '',
      category: 'Keberangkatan Akbar',
      date: '09 Desember 2026',
      location: 'Makassar',
      excerpt: '',
      content: '',
      coverImage: null,
    });
    notify('Berita berhasil diterbitkan ke Website & Portal Berita!');
  };

  const handleSubmitArticle = (e) => {
    e.preventDefault();
    addArticle(articleForm);
    setArticleForm({
      title: '',
      category: 'Panduan Manasik',
      author: 'Tim Pembimbing UJAS TOUR',
      readTime: '4 Menit Baca',
      date: '09 Desember 2026',
      summary: '',
      content: '',
      coverImage: null,
    });
    notify('Artikel edukasi berhasil diterbitkan ke Portal Berita!');
  };

  const handleSaveMetrics = (e) => {
    e.preventDefault();
    updateMetrics({
      totalJamaah: Number(metricsForm.totalJamaah),
      totalGroups: Number(metricsForm.totalGroups),
      yearLicensed: Number(metricsForm.yearLicensed),
    });
    notify('Statistik jumlah jamaah & grup berhasil diperbarui di seluruh website!');
  };

  const handleAddPackage = (e) => {
    e.preventDefault();
    addPackage({
      slug: newPkgForm.title.toLowerCase().replace(/\s+/g, '-'),
      category: newPkgForm.category,
      title: newPkgForm.title,
      subtitle: `${newPkgForm.airline} (${newPkgForm.route}) · Program ${newPkgForm.duration}`,
      badge: newPkgForm.badge,
      quotaBadge: 'Tersedia',
      featured: false,
      currency: 'IDR',
      startingPriceNum: Number(newPkgForm.startingPriceNum),
      startingPriceLabel: newPkgForm.startingPriceLabel,
      dpLabel: 'Booking Seat Rp 5.000.000',
      dpNumIdr: 5000000,
      duration: newPkgForm.duration,
      airline: newPkgForm.airline,
      route: newPkgForm.route,
      schedules: ['Jadwal Terbaru Tersedia'],
      hotels: {
        madinah: newPkgForm.madinahHotel,
        makkah: newPkgForm.makkahHotel,
      },
      rooms: [
        {
          type: 'Quad',
          desc: '4 Orang / Kamar',
          priceLabel: newPkgForm.startingPriceLabel,
          priceNum: Number(newPkgForm.startingPriceNum),
        },
        {
          type: 'Triple',
          desc: '3 Orang / Kamar',
          priceLabel: `Rp ${(Number(newPkgForm.startingPriceNum) + 2500000).toLocaleString('id-ID')}`,
          priceNum: Number(newPkgForm.startingPriceNum) + 2500000,
        },
        {
          type: 'Double',
          desc: '2 Orang / Kamar',
          priceLabel: `Rp ${(Number(newPkgForm.startingPriceNum) + 5000000).toLocaleString('id-ID')}`,
          priceNum: Number(newPkgForm.startingPriceNum) + 5000000,
        },
      ],
      highlights: [
        `Tiket PP ${newPkgForm.airline}`,
        'Visa Umrah & SISKOPATUH',
        'Mutawwif & Pembimbing Berpengalaman',
        'Hotel Strategis Fullboard',
      ],
      included: ['Tiket PP', 'Visa', 'Hotel', 'Transportasi Bus AC', 'Mutawwif'],
      excluded: ['Pembuatan Paspor', 'Vaksinasi Meningitis'],
      terms: ['Harga & jadwal mengikuti ketentuan resmi UJAS TOUR.'],
      documents: ['KTP', 'Kartu Keluarga', 'Paspor aktif min. 7 bulan'],
      brochureImage: newPkgForm.brochureImage,
      themeTone: 'gold',
    });
    setNewPkgForm({
      ...newPkgForm,
      title: '',
      brochureImage: null,
    });
    notify('Paket Umrah baru ditambahkan & langsung tampil di website!');
  };

  const handlePackageBrochureUpload = async (pkgId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingState(`Mengunggah brosur "${file.name}" ke Vercel Blob...`);
    try {
      const res = await uploadMediaFile(file, 'brochures');
      updatePackage(pkgId, { brochureImage: res.url }, true);
      notify(
        res.source === 'vercel-blob'
          ? 'Brosur diunggah ke Vercel Blob & tampil di website!'
          : 'Brosur diunggah & tampil di website!',
      );
    } finally {
      setUploadingState('');
    }
  };

  const handleNewPkgBrochureUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingState(`Mengunggah pamflet "${file.name}" ke storage...`);
    try {
      const res = await uploadMediaFile(file, 'brochures');
      setNewPkgForm((prev) => ({ ...prev, brochureImage: res.url }));
      notify('Pamflet paket baru berhasil diunggah ke storage!');
    } finally {
      setUploadingState('');
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F4F2ED] text-[#261B0D]">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#1C1409] text-white">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo compact />
            <div className="hidden sm:block">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#F9B405]">
                Dashboard Admin CMS
              </div>
              <div className="text-xs text-white/70">
                Kelola Berita, Artikel, Dokumentasi Grup &amp; Paket Dinamis
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={syncNow}
              title="Sinkronkan ulang CMS dengan Vercel Blob Storage"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${
                storageStatus === 'connected'
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                  : 'border-amber-400/40 bg-amber-500/15 text-amber-200'
              }`}
            >
              {syncStatus === 'saving' || uploadingState ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Cloud className="h-3.5 w-3.5" />
              )}
              <span className="hidden md:inline">
                {uploadingState
                  ? 'Mengunggah...'
                  : syncStatus === 'saving'
                    ? 'Menyimpan ke Blob...'
                    : syncStatus === 'error'
                      ? 'Gagal Sinkron'
                      : storageStatus === 'connected'
                        ? 'Vercel Blob Terhubung'
                        : 'Mode Lokal'}
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenPortal}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F9B405] px-3.5 py-2 text-xs font-extrabold text-[#1C1409] transition hover:bg-white"
            >
              <Globe className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Portal Berita</span>
            </button>
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition hover:border-[#F9B405]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Website</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/15 px-3.5 py-2 text-xs font-bold text-red-200 transition hover:bg-red-500 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification & Active Upload Banner */}
      {uploadingState && (
        <div className="fixed bottom-16 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#9C6F00] px-5 py-2.5 text-xs font-bold text-white shadow-2xl">
          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
          <span>{uploadingState}</span>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1C1409] px-5 py-3 text-xs font-bold text-[#F9B405] shadow-2xl ring-1 ring-[#F9B405]">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <main className="mx-auto max-w-[1320px] space-y-6 px-4 py-6 sm:px-6">
        {/* Top KPI Bar */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-2xl border border-[#F9B405]/40 bg-[#1C1409] p-4 text-white">
            <div className="text-[11px] font-bold uppercase text-[#F9B405]">Jamaah Berangkat</div>
            <div className="mt-1 text-2xl font-extrabold">
              {metrics.totalJamaah.toLocaleString('id-ID')}+
            </div>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <div className="text-[11px] font-bold uppercase text-[#9C6F00]">Total Grup</div>
            <div className="mt-1 text-2xl font-extrabold">{metrics.totalGroups}+</div>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <div className="text-[11px] font-bold uppercase text-[#9C6F00]">Album Grup</div>
            <div className="mt-1 text-2xl font-extrabold">{groupDocs.length}</div>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <div className="text-[11px] font-bold uppercase text-[#9C6F00]">Post Berita</div>
            <div className="mt-1 text-2xl font-extrabold">{news.length}</div>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <div className="text-[11px] font-bold uppercase text-[#9C6F00]">Post Artikel</div>
            <div className="mt-1 text-2xl font-extrabold">{articles.length}</div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-4">
            <div className="text-[11px] font-bold uppercase text-[#9C6F00]">Paket Aktif</div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-2xl font-extrabold">{packages.length}</span>
              <button
                type="button"
                onClick={() => {
                  resetToDefaults();
                  notify('Data demo berhasil dikembalikan ke pengaturan awal.');
                }}
                title="Reset data demo"
                className="inline-flex items-center gap-1 rounded-lg bg-[#F4F2ED] px-2 py-1 text-[10px] font-bold text-[#5C4E3C] hover:bg-[#F9B405] hover:text-[#1C1409]"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap gap-2 rounded-2xl border border-black/10 bg-white p-2">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                  active
                    ? 'bg-[#1C1409] text-[#F9B405]'
                    : 'text-[#5C4E3C] hover:bg-[#F4F2ED] hover:text-[#261B0D]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: UPLOAD DOKUMENTASI PER GRUP KEBERANGKATAN */}
        {activeTab === 'groups' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSubmitGroup}
              className="space-y-4 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-6"
            >
              <h2 className="text-xl font-extrabold">
                Upload Dokumentasi Per Grup Keberangkatan
              </h2>
              <p className="text-xs text-[#5C4E3C]">
                Bisa upload langsung <strong>1 folder dokumentasi</strong> (foto &amp; video otomatis
                terpisah dan masuk ke album grup) atau pilih file satu per satu.
              </p>

              {/* Upload Per Folder (Foto & Video sekaligus) */}
              <div className="rounded-2xl border-2 border-dashed border-[#F9B405] bg-[#1C1409] p-4 text-white">
                <label className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9B405] text-[#1C1409]">
                      <FolderUp className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#F9B405]">
                        Upload 1 Folder Sekaligus (Foto &amp; Video Keberangkatan)
                      </div>
                      <div className="text-[11px] text-white/75">
                        Pilih folder grup dari komputer — semua foto &amp; video di dalamnya terbaca
                        otomatis
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#F9B405] px-4 py-2 text-xs font-extrabold text-[#1C1409]">
                    Pilih Folder
                  </span>
                  <input
                    type="file"
                    webkitdirectory=""
                    directory=""
                    multiple
                    onChange={handleGroupFolderUpload}
                    className="hidden"
                  />
                </label>
                {folderSummary && (
                  <div className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-[#F9B405]">
                    {folderSummary}
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Nama / Nomor Grup *
                  </label>
                  <input
                    required
                    value={groupForm.groupCode}
                    onChange={(e) => setGroupForm({ ...groupForm, groupCode: e.target.value })}
                    placeholder="Contoh: Grup 184 · Makassar"
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Tanggal Keberangkatan *
                  </label>
                  <input
                    required
                    value={groupForm.departureDate}
                    onChange={(e) =>
                      setGroupForm({ ...groupForm, departureDate: e.target.value })
                    }
                    placeholder="Contoh: 18 Desember 2026"
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Jumlah Jamaah
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={groupForm.jamaahCount}
                    onChange={(e) =>
                      setGroupForm({ ...groupForm, jamaahCount: e.target.value })
                    }
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Program Paket
                  </label>
                  <select
                    value={groupForm.programName}
                    onChange={(e) =>
                      setGroupForm({ ...groupForm, programName: e.target.value })
                    }
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Deskripsi Momen Keberangkatan *
                </label>
                <textarea
                  required
                  rows={3}
                  value={groupForm.description}
                  onChange={(e) =>
                    setGroupForm({ ...groupForm, description: e.target.value })
                  }
                  placeholder="Ceritakan suasana pelepasan di bandara, manasik, atau kegiatan di Tanah Suci..."
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              {/* Multi Photo Upload */}
              <div className="rounded-2xl border border-dashed border-[#9C6F00]/50 bg-[#FBF9F4] p-4">
                <label className="flex cursor-pointer items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F9B405] text-[#1C1409]">
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#261B0D]">
                        Tambah Foto Terpilih ({groupPhotos.length} Foto)
                      </div>
                      <div className="text-[11px] text-[#5C4E3C]">
                        JPG, PNG, WEBP — pilih banyak foto atau dari folder di atas
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#1C1409] px-3 py-1.5 text-xs font-bold text-white">
                    Pilih Foto
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGroupPhotosUpload}
                    className="hidden"
                  />
                </label>
                {groupPhotos.length > 0 && (
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {groupPhotos.map((ph) => (
                      <div key={ph.id} className="group relative">
                        <img
                          src={ph.url}
                          alt={ph.caption}
                          className="h-16 w-full rounded-lg object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setGroupPhotos((prev) => prev.filter((item) => item.id !== ph.id))
                          }
                          aria-label="Hapus foto"
                          className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/75 text-white hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Video Upload or URL */}
              <div className="space-y-3 rounded-2xl border border-black/10 bg-[#FAFAFA] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#261B0D]">
                    <Video className="h-4 w-4 text-[#9C6F00]" />
                    Video Keberangkatan ({groupLocalVideos.length} File)
                  </div>
                  <label className="cursor-pointer rounded-full border border-[#1C1409]/20 bg-white px-3 py-1 text-[11px] font-bold hover:bg-[#F9B405]">
                    + File Video (MP4/WebM)
                    <input
                      type="file"
                      accept="video/*"
                      multiple
                      onChange={handleGroupVideoFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {groupLocalVideos.length > 0 && (
                  <div className="space-y-1.5">
                    {groupLocalVideos.map((vid) => (
                      <div
                        key={vid.id}
                        className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 text-xs"
                      >
                        <span className="truncate font-semibold text-[#261B0D]">{vid.title}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setGroupLocalVideos((prev) =>
                              prev.filter((item) => item.id !== vid.id)
                            )
                          }
                          className="ml-2 text-red-600 hover:underline"
                        >
                          Hapus
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    value={groupForm.videoTitle}
                    onChange={(e) =>
                      setGroupForm({ ...groupForm, videoTitle: e.target.value })
                    }
                    placeholder="Judul Video YouTube (opsional)"
                    className="rounded-xl border border-black/15 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    value={groupForm.videoUrl}
                    onChange={(e) =>
                      setGroupForm({ ...groupForm, videoUrl: e.target.value })
                    }
                    placeholder="Link YouTube / Instagram / TikTok (opsional)"
                    className="rounded-xl border border-black/15 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-[#45433E]">
                <input
                  type="checkbox"
                  checked={groupForm.incrementMetrics}
                  onChange={(e) =>
                    setGroupForm({ ...groupForm, incrementMetrics: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#9C6F00]"
                />
                Otomatis tambahkan jumlah jamaah grup ini ke statistik website
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1C1409] py-3 text-sm font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
              >
                <Upload className="h-4 w-4" />
                Publikasikan Dokumentasi Grup
              </button>
            </form>

            {/* Existing Group Docs List */}
            <div className="space-y-3 lg:col-span-6">
              <h3 className="text-base font-extrabold">
                Daftar Album Grup Tersimpan ({groupDocs.length})
              </h3>
              {groupDocs.map((grp) => (
                <div
                  key={grp.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-black/10 bg-white p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#FBF7EC] px-2.5 py-0.5 text-xs font-extrabold text-[#9C6F00]">
                        {grp.groupCode}
                      </span>
                      <span className="text-xs font-semibold text-[#5C4E3C]">
                        {grp.departureDate} · {grp.jamaahCount} Jamaah
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-extrabold">{grp.programName}</div>
                    <p className="mt-1 text-xs text-[#5C4E3C]">{grp.description}</p>
                    <div className="mt-2 text-[11px] font-bold text-[#9C6F00]">
                      {grp.photos?.length || 0} Foto · {grp.videos?.length || 0} Video
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteGroupDoc(grp.id)}
                    aria-label={`Hapus ${grp.groupCode}`}
                    className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: POST BERITA */}
        {activeTab === 'news' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSubmitNews}
              className="space-y-4 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-6"
            >
              <h2 className="text-xl font-extrabold">Buat &amp; Terbitkan Berita Baru</h2>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Judul Berita *
                </label>
                <input
                  required
                  value={newsForm.title}
                  onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                  placeholder="Contoh: Pelepasan 90 Jamaah Umrah Bahagia Grup 184 Makassar"
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Kategori</label>
                  <select
                    value={newsForm.category}
                    onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2.5 text-xs font-bold"
                  >
                    <option>Keberangkatan Akbar</option>
                    <option>Manasik Ibadah</option>
                    <option>Keberangkatan Grup</option>
                    <option>Pengumuman Resmi</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Tanggal</label>
                  <input
                    value={newsForm.date}
                    onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Lokasi</label>
                  <input
                    value={newsForm.location}
                    onChange={(e) => setNewsForm({ ...newsForm, location: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Ringkasan Singkat *
                </label>
                <textarea
                  required
                  rows={2}
                  value={newsForm.excerpt}
                  onChange={(e) => setNewsForm({ ...newsForm, excerpt: e.target.value })}
                  placeholder="Ringkasan yang tampil pada kartu berita..."
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Isi Berita Lengkap
                </label>
                <textarea
                  rows={4}
                  value={newsForm.content}
                  onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                  placeholder="Tulis berita lengkap di sini..."
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#9C6F00] bg-[#FBF9F4] px-4 py-2.5 text-xs font-bold text-[#9C6F00]">
                  <Upload className="h-4 w-4" />
                  {newsForm.coverImage ? 'Ganti Foto Cover Berita ✓' : 'Upload Foto Cover Berita'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleCoverUpload(e, setNewsForm, 'news')}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#9C6F00] py-3 text-sm font-extrabold text-white transition hover:bg-[#1C1409]"
              >
                <Plus className="h-4 w-4" />
                Terbitkan Berita ke Website
              </button>
            </form>

            <div className="space-y-3 lg:col-span-6">
              <h3 className="text-base font-extrabold">Berita Aktif ({news.length})</h3>
              {news.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4"
                >
                  <div>
                    <div className="text-[11px] font-bold text-[#9C6F00]">
                      {item.category} · {item.date} · {item.location}
                    </div>
                    <div className="mt-1 text-sm font-extrabold">{item.title}</div>
                    <p className="mt-1 text-xs text-[#5C4E3C]">{item.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteNews(item.id)}
                    className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: POST ARTIKEL */}
        {activeTab === 'articles' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSubmitArticle}
              className="space-y-4 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-6"
            >
              <h2 className="text-xl font-extrabold">Tulis &amp; Terbitkan Artikel Edukasi</h2>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Judul Artikel *
                </label>
                <input
                  required
                  value={articleForm.title}
                  onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                  placeholder="Contoh: Doa dan Etika Ziarah di Raudhah Masjid Nabawi"
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Topik</label>
                  <select
                    value={articleForm.category}
                    onChange={(e) =>
                      setArticleForm({ ...articleForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2.5 text-xs font-bold"
                  >
                    <option>Panduan Manasik</option>
                    <option>Tips Kesehatan Jamaah</option>
                    <option>Edukasi Haji &amp; Umrah</option>
                    <option>Kisah Hikmah</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Penulis</label>
                  <input
                    value={articleForm.author}
                    onChange={(e) => setArticleForm({ ...articleForm, author: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Estimasi Baca
                  </label>
                  <input
                    value={articleForm.readTime}
                    onChange={(e) =>
                      setArticleForm({ ...articleForm, readTime: e.target.value })
                    }
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Ringkasan Artikel *
                </label>
                <textarea
                  required
                  rows={2}
                  value={articleForm.summary}
                  onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })}
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Konten Artikel Lengkap *
                </label>
                <textarea
                  required
                  rows={5}
                  value={articleForm.content}
                  onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#9C6F00] bg-[#FBF9F4] px-4 py-2.5 text-xs font-bold text-[#9C6F00]">
                  <Upload className="h-4 w-4" />
                  {articleForm.coverImage
                    ? 'Ganti Gambar Cover Artikel ✓'
                    : 'Upload Gambar Cover Artikel'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleCoverUpload(e, setArticleForm, 'articles')}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1C1409] py-3 text-sm font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
              >
                <Plus className="h-4 w-4" />
                Terbitkan Artikel
              </button>
            </form>

            <div className="space-y-3 lg:col-span-6">
              <h3 className="text-base font-extrabold">Artikel Terbit ({articles.length})</h3>
              {articles.map((art) => (
                <div
                  key={art.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4"
                >
                  <div>
                    <div className="text-[11px] font-bold text-[#9C6F00]">
                      {art.category} · {art.author} · {art.readTime}
                    </div>
                    <div className="mt-1 text-sm font-extrabold">{art.title}</div>
                    <p className="mt-1 text-xs text-[#5C4E3C]">{art.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteArticle(art.id)}
                    className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PAKET UMROH & STATISTIK JAMAAH DINAMIS */}
        {activeTab === 'dynamic' && (
          <div className="space-y-6">
            {/* Dynamic Jamaah Stats Editor */}
            <form
              onSubmit={handleSaveMetrics}
              className="rounded-3xl border border-[#F9B405]/50 bg-white p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-extrabold">
                    <Users className="h-5 w-5 text-[#9C6F00]" />
                    Statistik Dinamis Jamaah &amp; Grup Keberangkatan
                  </h2>
                  <p className="text-xs text-[#5C4E3C]">
                    Angka yang disimpan langsung memperbarui counter di Tampilan 1, Tampilan 2,
                    Tampilan 3, dan Portal Berita.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setMetricsForm((prev) => ({
                      ...prev,
                      totalJamaah: Number(prev.totalJamaah) + 45,
                      totalGroups: Number(prev.totalGroups) + 1,
                    }))
                  }
                  className="rounded-full bg-[#FBF7EC] px-4 py-2 text-xs font-extrabold text-[#9C6F00] hover:bg-[#F9B405] hover:text-[#1C1409]"
                >
                  + Simulasi 1 Grup (+45 Jamaah)
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Total Jamaah Diberangkatkan
                  </label>
                  <input
                    type="number"
                    value={metricsForm.totalJamaah}
                    onChange={(e) =>
                      setMetricsForm({ ...metricsForm, totalJamaah: e.target.value })
                    }
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3 text-lg font-extrabold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Total Grup Keberangkatan
                  </label>
                  <input
                    type="number"
                    value={metricsForm.totalGroups}
                    onChange={(e) =>
                      setMetricsForm({ ...metricsForm, totalGroups: e.target.value })
                    }
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3 text-lg font-extrabold"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Tahun Izin Resmi Kemenag
                  </label>
                  <input
                    type="number"
                    value={metricsForm.yearLicensed}
                    onChange={(e) =>
                      setMetricsForm({ ...metricsForm, yearLicensed: e.target.value })
                    }
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-4 py-3 text-lg font-extrabold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#1C1409] px-6 py-3 text-xs font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
              >
                <Save className="h-4 w-4" />
                Simpan Statistik Dinamis
              </button>
            </form>

            {/* Dynamic Packages Editor + Add New */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-7">
                <h3 className="text-lg font-extrabold">
                  Edit Harga, Badge Promo &amp; Jadwal Paket ({packages.length})
                </h3>
                <div className="space-y-4">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="rounded-2xl border border-black/10 bg-[#FAFAFA] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-[#9C6F00]">{pkg.category}</span>
                          <div className="text-base font-extrabold">{pkg.title}</div>
                        </div>
                        {packages.length > 1 && (
                          <button
                            type="button"
                            onClick={() => deletePackage(pkg.id)}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>

                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#5C4E3C]">
                            Label Harga Mulai
                          </label>
                          <input
                            value={pkg.startingPriceLabel}
                            onChange={(e) =>
                              updatePackage(pkg.id, { startingPriceLabel: e.target.value })
                            }
                            className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs font-bold"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#5C4E3C]">
                            Badge Promo / Kuota
                          </label>
                          <input
                            value={pkg.badge}
                            onChange={(e) => updatePackage(pkg.id, { badge: e.target.value })}
                            className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs font-bold"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#5C4E3C]">
                            Status Seat
                          </label>
                          <input
                            value={pkg.quotaBadge}
                            onChange={(e) =>
                              updatePackage(pkg.id, { quotaBadge: e.target.value })
                            }
                            className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs"
                          />
                        </div>
                      </div>

                      <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#5C4E3C]">
                            Maskapai
                          </label>
                          <input
                            value={pkg.airline}
                            onChange={(e) => updatePackage(pkg.id, { airline: e.target.value })}
                            className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#5C4E3C]">
                            Durasi / Program
                          </label>
                          <input
                            value={pkg.duration}
                            onChange={(e) => updatePackage(pkg.id, { duration: e.target.value })}
                            className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#5C4E3C]">
                            Nominal Mulai (Angka Estimator)
                          </label>
                          <input
                            type="number"
                            value={pkg.startingPriceNum}
                            onChange={(e) =>
                              updatePackage(pkg.id, { startingPriceNum: Number(e.target.value || 0) })
                            }
                            className="w-full rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      {/* Room Price Breakdown Editor (Quad / Triple / Double) */}
                      <div className="mt-3 grid gap-2 sm:grid-cols-3">
                        {pkg.rooms.map((room, rIdx) => (
                          <div key={room.type}>
                            <label className="mb-1 block text-[10px] font-bold uppercase text-[#9C6F00]">
                              Harga {room.type}
                            </label>
                            <input
                              value={room.priceLabel}
                              onChange={(e) => {
                                const nextRooms = pkg.rooms.map((rm, idx) =>
                                  idx === rIdx ? { ...rm, priceLabel: e.target.value } : rm
                                );
                                const patch = { rooms: nextRooms };
                                if (rIdx === 0) {
                                  patch.startingPriceLabel = e.target.value;
                                }
                                updatePackage(pkg.id, patch);
                              }}
                              className="w-full rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-semibold"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Brochure / Pamphlet Upload & Preview */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#9C6F00]/45 bg-[#FBF9F4] p-3">
                        <div className="flex items-center gap-3">
                          {pkg.brochureImage ? (
                            <img
                              src={pkg.brochureImage}
                              alt={`Pamflet ${pkg.title}`}
                              className="h-14 w-14 rounded-lg border border-black/10 object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EFE7D4] text-[#9C6F00]">
                              <ImageIcon className="h-5 w-5" />
                            </div>
                          )}
                          <div>
                            <div className="text-xs font-extrabold text-[#261B0D]">
                              Brosur / Pamflet Paket
                            </div>
                            <div className="text-[11px] text-[#5C4E3C]">
                              {pkg.brochureImage
                                ? 'Pamflet aktif & tampil di website'
                                : 'Upload flyer JPG/PNG agar tampil di kartu & detail paket'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="cursor-pointer rounded-full bg-[#1C1409] px-3.5 py-1.5 text-[11px] font-bold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white">
                            {pkg.brochureImage ? 'Ganti Pamflet' : '+ Upload Brosur/Pamflet'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handlePackageBrochureUpload(pkg.id, e)}
                              className="hidden"
                            />
                          </label>
                          {pkg.brochureImage && (
                            <button
                              type="button"
                              onClick={() => updatePackage(pkg.id, { brochureImage: null })}
                              className="rounded-full border border-red-300 px-3 py-1.5 text-[11px] font-bold text-red-600 hover:bg-red-50"
                            >
                              Hapus
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleAddPackage}
                className="space-y-3 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-5"
              >
                <h3 className="text-lg font-extrabold">Tambah Paket Baru</h3>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Nama Paket *
                  </label>
                  <input
                    required
                    value={newPkgForm.title}
                    onChange={(e) => setNewPkgForm({ ...newPkgForm, title: e.target.value })}
                    placeholder="Contoh: Umrah Syawal Berkah 12 Hari"
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Kategori</label>
                    <select
                      value={newPkgForm.category}
                      onChange={(e) =>
                        setNewPkgForm({ ...newPkgForm, category: e.target.value })
                      }
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2 text-xs font-bold"
                    >
                      <option>Umrah</option>
                      <option>Haji Khusus</option>
                      <option>Wisata Religi</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Badge</label>
                    <input
                      value={newPkgForm.badge}
                      onChange={(e) => setNewPkgForm({ ...newPkgForm, badge: e.target.value })}
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2 text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                      Label Harga
                    </label>
                    <input
                      value={newPkgForm.startingPriceLabel}
                      onChange={(e) =>
                        setNewPkgForm({ ...newPkgForm, startingPriceLabel: e.target.value })
                      }
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                      Nominal Angka
                    </label>
                    <input
                      type="number"
                      value={newPkgForm.startingPriceNum}
                      onChange={(e) =>
                        setNewPkgForm({ ...newPkgForm, startingPriceNum: e.target.value })
                      }
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2 text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Maskapai</label>
                    <input
                      value={newPkgForm.airline}
                      onChange={(e) => setNewPkgForm({ ...newPkgForm, airline: e.target.value })}
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Durasi</label>
                    <input
                      value={newPkgForm.duration}
                      onChange={(e) =>
                        setNewPkgForm({ ...newPkgForm, duration: e.target.value })
                      }
                      className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3 py-2 text-xs"
                    />
                  </div>
                </div>
                <div className="rounded-xl border border-dashed border-[#9C6F00]/50 bg-[#FBF9F4] p-3">
                  <label className="flex cursor-pointer items-center justify-between gap-2 text-xs font-bold text-[#9C6F00]">
                    <span className="inline-flex items-center gap-1.5">
                      <Upload className="h-4 w-4" />
                      {newPkgForm.brochureImage
                        ? 'Pamflet Siap Dipasang ✓'
                        : 'Upload Brosur / Pamflet (Opsional)'}
                    </span>
                    <span className="rounded-full bg-[#1C1409] px-3 py-1 text-[11px] text-white">
                      Pilih File
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleNewPkgBrochureUpload}
                      className="hidden"
                    />
                  </label>
                  {newPkgForm.brochureImage && (
                    <img
                      src={newPkgForm.brochureImage}
                      alt="Preview brosur baru"
                      className="mt-2 h-24 w-full rounded-lg object-cover"
                    />
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#9C6F00] py-3 text-xs font-extrabold text-white transition hover:bg-[#1C1409]"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Paket ke Katalog Website
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 5: TESTIMONI VIDEO (YOUTUBE / INSTAGRAM / TIKTOK) */}
        {activeTab === 'videos' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddVideoTestimonial}
              className="space-y-4 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-6"
            >
              <h2 className="text-xl font-extrabold">
                Tambah Video Testimoni (YouTube / Instagram / TikTok)
              </h2>
              <p className="text-xs text-[#5C4E3C]">
                Tempelkan tautan YouTube (Watch / Shorts / youtu.be), Instagram (Reels / Post),
                atau TikTok (<code>tiktok.com/@akun/video/...</code> / shortlink). Sistem otomatis
                mengubahnya menjadi pemutar video di website.
              </p>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Link Video YouTube, Instagram, atau TikTok *
                </label>
                <input
                  required
                  type="url"
                  value={videoForm.videoUrl}
                  onChange={(e) => setVideoForm({ ...videoForm, videoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=... | https://www.instagram.com/reel/... | https://www.tiktok.com/@.../video/..."
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
                {videoForm.videoUrl.trim() && (
                  <div
                    className={`mt-2 rounded-xl px-3 py-2 text-xs font-bold ${
                      detectedVideo.platform === 'youtube' ||
                      detectedVideo.platform === 'instagram' ||
                      (detectedVideo.platform === 'tiktok' && detectedVideo.embedUrl)
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {detectedVideo.platform === 'youtube' &&
                      'Terdeteksi: YouTube Embed (Siap Autoplay di Modal Website) ✓'}
                    {detectedVideo.platform === 'instagram' &&
                      'Terdeteksi: Instagram Reels / Post Embed (Siap Diputar di Website) ✓'}
                    {detectedVideo.platform === 'tiktok' &&
                      (detectedVideo.embedUrl
                        ? 'Terdeteksi: TikTok Video Embed (Siap Diputar di Modal Website) ✓'
                        : 'Terdeteksi: Link TikTok — disarankan link penuh /@user/video/ID untuk pemutar inline (atau dibuka via tombol).')}
                    {detectedVideo.platform !== 'youtube' &&
                      detectedVideo.platform !== 'instagram' &&
                      detectedVideo.platform !== 'tiktok' &&
                      'Format link eksternal — akan dibuka lewat tombol tautan video.'}
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                  Judul Testimoni *
                </label>
                <input
                  required
                  value={videoForm.title}
                  onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                  placeholder="Contoh: Testimoni Rombongan Jamaah Bone Grup 184"
                  className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">
                    Asal Daerah Jamaah
                  </label>
                  <input
                    value={videoForm.region}
                    onChange={(e) => setVideoForm({ ...videoForm, region: e.target.value })}
                    placeholder="Makassar / Bone / Gorontalo..."
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#9C6F00]">Durasi</label>
                  <input
                    value={videoForm.duration}
                    onChange={(e) => setVideoForm({ ...videoForm, duration: e.target.value })}
                    placeholder="1:30"
                    className="w-full rounded-xl border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1C1409] py-3 text-sm font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
              >
                <Play className="h-4 w-4" />
                Simpan ke Playlist Video Website
              </button>
            </form>

            <div className="space-y-3 lg:col-span-6">
              <h3 className="text-base font-extrabold">
                Daftar Playlist Video Aktif ({videoTestimonials.length})
              </h3>
              {videoTestimonials.map((vid) => {
                const info = parseVideoUrl(vid.videoUrl || vid.youtubeSearchUrl || '');
                return (
                  <div
                    key={vid.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#9C6F00]">
                        <span className="rounded-full bg-[#FBF7EC] px-2.5 py-0.5 uppercase">
                          {info.platform === 'instagram'
                            ? 'Instagram'
                            : info.platform === 'youtube'
                              ? 'YouTube'
                              : info.platform === 'tiktok'
                                ? 'TikTok'
                                : 'Link'}
                        </span>
                        <span>
                          {vid.region} · {vid.duration}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-extrabold">{vid.title}</div>
                      <div className="mt-0.5 truncate text-xs text-[#5C4E3C]">
                        {vid.videoUrl || vid.youtubeSearchUrl}
                      </div>
                    </div>
                    {videoTestimonials.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteVideoTestimonial(vid.id)}
                        className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
