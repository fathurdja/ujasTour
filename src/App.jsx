import { useEffect, useState } from 'react';
import { ViewSwitcher, VIEW_OPTIONS } from './components/shared/ViewSwitcher';
import { PackageDetailModal } from './components/shared/PackageDetailModal';
import { VideoLightboxModal } from './components/shared/VideoLightboxModal';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';
import { ObsidianSignatureView } from './views/ObsidianSignatureView';
import { IvorySanctuaryView } from './views/IvorySanctuaryView';
import { HaramainBentoView } from './views/HaramainBentoView';

function getInitialView() {
  if (typeof window === 'undefined') return 'obsidian';
  const params = new URLSearchParams(window.location.search);
  const v = params.get('view');
  if (VIEW_OPTIONS.some((opt) => opt.id === v)) {
    return v;
  }
  return 'obsidian';
}

export default function App() {
  const [activeView, setActiveView] = useState(getInitialView);
  const [modalPackage, setModalPackage] = useState(null);
  const [videoModalState, setVideoModalState] = useState({
    open: false,
    videoId: null,
  });
  const [selectedFormPackage, setSelectedFormPackage] = useState('');

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('view', activeView);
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

  return (
    <div className="min-h-screen font-sans">
      <ViewSwitcher activeView={activeView} onChange={handleChangeView} />

      {activeView === 'obsidian' && (
        <ObsidianSignatureView
          onOpenPackage={setModalPackage}
          onOpenVideo={handleOpenVideo}
          selectedFormPackage={selectedFormPackage}
          onSelectFormPackage={setSelectedFormPackage}
        />
      )}

      {activeView === 'ivory' && (
        <IvorySanctuaryView
          onOpenPackage={setModalPackage}
          onOpenVideo={handleOpenVideo}
          selectedFormPackage={selectedFormPackage}
          onSelectFormPackage={setSelectedFormPackage}
        />
      )}

      {activeView === 'bento' && (
        <HaramainBentoView
          onOpenPackage={setModalPackage}
          onOpenVideo={handleOpenVideo}
          selectedFormPackage={selectedFormPackage}
          onSelectFormPackage={setSelectedFormPackage}
        />
      )}

      <PackageDetailModal
        pkg={modalPackage}
        onClose={() => setModalPackage(null)}
        onSelectForForm={handleSelectForForm}
      />

      <VideoLightboxModal
        isOpen={videoModalState.open}
        initialVideoId={videoModalState.videoId}
        onClose={() => setVideoModalState({ open: false, videoId: null })}
      />

      <FloatingWhatsApp />
    </div>
  );
}
