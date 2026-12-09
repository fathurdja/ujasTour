import { useEffect, useState } from 'react';
import { UjasContentProvider } from './context/UjasContentContext';
import { PackageDetailModal } from './components/shared/PackageDetailModal';
import { BrochureLightboxModal } from './components/shared/BrochureLightboxModal';
import { VideoLightboxModal } from './components/shared/VideoLightboxModal';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';
import { ObsidianSignatureView } from './views/ObsidianSignatureView';
import { NewsPortalView } from './components/portal/NewsPortalView';
import { AdminDashboardView } from './components/portal/AdminDashboardView';

function getInitialView() {
  if (typeof window === 'undefined') return 'obsidian';
  const pathname = window.location.pathname.replace(/\/+$/, '');
  if (pathname === '/admin') return 'admin';
  if (pathname === '/portal') return 'portal';

  const params = new URLSearchParams(window.location.search);
  const v = params.get('view');
  if (v === 'admin' || v === 'portal') return v;

  return 'obsidian';
}

function AppShell() {
  const [activeView, setActiveView] = useState(getInitialView);
  const [modalPackage, setModalPackage] = useState(null);
  const [brochurePackage, setBrochurePackage] = useState(null);
  const [videoModalState, setVideoModalState] = useState({
    open: false,
    videoId: null,
  });
  const [selectedFormPackage, setSelectedFormPackage] = useState('');

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('view');
    if (activeView === 'admin') {
      url.pathname = '/admin';
    } else if (activeView === 'portal') {
      url.pathname = '/portal';
    } else {
      url.pathname = '/';
    }
    window.history.replaceState({}, '', url);
  }, [activeView]);

  const handleChangeView = (viewId) => {
    setActiveView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVideo = (videoId) => {
    setVideoModalState({ open: true, videoId });
  };

  const handleSelectForForm = (pkgTitle) => {
    setSelectedFormPackage(pkgTitle);
    setTimeout(() => {
      const el = document.getElementById('daftar');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const isAdmin = activeView === 'admin';

  return (
    <div className="min-h-screen font-sans">
      {activeView === 'obsidian' && (
        <ObsidianSignatureView
          onOpenPackage={setModalPackage}
          onOpenBrochure={setBrochurePackage}
          onOpenVideo={handleOpenVideo}
          selectedFormPackage={selectedFormPackage}
          onSelectFormPackage={setSelectedFormPackage}
          onOpenPortal={() => handleChangeView('portal')}
        />
      )}

      {activeView === 'portal' && (
        <NewsPortalView onBackToSite={() => handleChangeView('obsidian')} />
      )}

      {isAdmin && (
        <AdminDashboardView
          onBackToSite={() => handleChangeView('obsidian')}
          onOpenPortal={() => handleChangeView('portal')}
        />
      )}

      <PackageDetailModal
        pkg={modalPackage}
        onClose={() => setModalPackage(null)}
        onSelectForForm={handleSelectForForm}
        onOpenBrochure={(pkg) => {
          setModalPackage(null);
          setBrochurePackage(pkg);
        }}
      />

      <BrochureLightboxModal
        pkg={brochurePackage}
        onClose={() => setBrochurePackage(null)}
      />

      <VideoLightboxModal
        isOpen={videoModalState.open}
        initialVideoId={videoModalState.videoId}
        onClose={() => setVideoModalState({ open: false, videoId: null })}
      />

      {!isAdmin && <FloatingWhatsApp />}
    </div>
  );
}

export default function App() {
  return (
    <UjasContentProvider>
      <AppShell />
    </UjasContentProvider>
  );
}
