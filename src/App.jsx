import { useEffect, useState } from 'react';
import { UjasContentProvider } from './context/UjasContentContext';
import { ViewSwitcher, VIEW_OPTIONS } from './components/shared/ViewSwitcher';
import { PackageDetailModal } from './components/shared/PackageDetailModal';
import { BrochureLightboxModal } from './components/shared/BrochureLightboxModal';
import { VideoLightboxModal } from './components/shared/VideoLightboxModal';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';
import { ObsidianSignatureView } from './views/ObsidianSignatureView';
import { IvorySanctuaryView } from './views/IvorySanctuaryView';
import { HaramainBentoView } from './views/HaramainBentoView';
import { NewsPortalView } from './components/portal/NewsPortalView';
import { AdminDashboardView } from './components/portal/AdminDashboardView';

function getInitialView() {
  if (typeof window === 'undefined') return 'obsidian';
  const pathname = window.location.pathname.replace(/\/+$/, '');
  if (pathname === '/admin') {
    return 'admin';
  }
  const params = new URLSearchParams(window.location.search);
  const v = params.get('view');
  if (v === 'admin' || VIEW_OPTIONS.some((opt) => opt.id === v)) {
    return v;
  }
  return 'obsidian';
}

function AppShell() {
  const [activeView, setActiveView] = useState(getInitialView);
  const [lastSiteView, setLastSiteView] = useState('obsidian');
  const [modalPackage, setModalPackage] = useState(null);
  const [brochurePackage, setBrochurePackage] = useState(null);
  const [videoModalState, setVideoModalState] = useState({
    open: false,
    videoId: null,
  });
  const [selectedFormPackage, setSelectedFormPackage] = useState('');

  useEffect(() => {
    const url = new URL(window.location.href);
    if (activeView === 'admin') {
      url.pathname = '/admin';
      url.searchParams.delete('view');
    } else {
      url.pathname = '/';
      url.searchParams.set('view', activeView);
    }
    window.history.replaceState({}, '', url);
  }, [activeView]);

  const handleChangeView = (viewId) => {
    if (viewId === 'obsidian' || viewId === 'ivory' || viewId === 'bento') {
      setLastSiteView(viewId);
    }
    setActiveView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVideo = (videoId) => {
    setVideoModalState({ open: true, videoId });
  };

  const handleSelectForForm = (pkgTitle) => {
    setSelectedFormPackage(pkgTitle);
    const targetId =
      activeView === 'obsidian'
        ? 'daftar'
        : activeView === 'ivory'
        ? 'ivory-daftar'
        : 'bento-register';
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const isAdmin = activeView === 'admin';

  return (
    <div className="min-h-screen font-sans">
      {!isAdmin && (
        <ViewSwitcher activeView={activeView} onChange={handleChangeView} />
      )}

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

      {activeView === 'ivory' && (
        <IvorySanctuaryView
          onOpenPackage={setModalPackage}
          onOpenBrochure={setBrochurePackage}
          onOpenVideo={handleOpenVideo}
          selectedFormPackage={selectedFormPackage}
          onSelectFormPackage={setSelectedFormPackage}
          onOpenPortal={() => handleChangeView('portal')}
        />
      )}

      {activeView === 'bento' && (
        <HaramainBentoView
          onOpenPackage={setModalPackage}
          onOpenBrochure={setBrochurePackage}
          onOpenVideo={handleOpenVideo}
          selectedFormPackage={selectedFormPackage}
          onSelectFormPackage={setSelectedFormPackage}
          onOpenPortal={() => handleChangeView('portal')}
        />
      )}

      {activeView === 'portal' && (
        <NewsPortalView onBackToSite={() => handleChangeView(lastSiteView)} />
      )}

      {isAdmin && (
        <AdminDashboardView
          onBackToSite={() => handleChangeView(lastSiteView)}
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
