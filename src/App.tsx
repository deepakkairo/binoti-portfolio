import { useCallback, useEffect, useState } from 'react';
import { AboutAndCollab } from './components/AboutAndCollab';
import { ConnectAndFooter } from './components/ConnectAndFooter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VideoPreviewModal } from './components/Modals';
import { PETAL_BURST_EVENT, PetalCanvas } from './components/PetalCanvas';
import { SocialAndShowcase } from './components/SocialAndShowcase';
import {
  DEFAULT_STATS,
  DEFAULT_VIDEOS,
  STORAGE_KEYS,
  type CreatorStats,
  type VideoCategory,
  type VideoEntry,
} from './data/creatorData';

const TRACKED_SECTIONS = ['home', 'vlogs', 'about', 'collaborate', 'connect'] as const;

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [stats] = useState<CreatorStats>(() =>
    readJsonStorage<CreatorStats>(STORAGE_KEYS.stats, DEFAULT_STATS)
  );
  const [videos] = useState<VideoEntry[]>(DEFAULT_VIDEOS);
  const [portraitDataUrl] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.portrait);
    } catch {
      return null;
    }
  });

  const [activeCategory, setActiveCategory] = useState<VideoCategory>('All');
  const [previewVideo, setPreviewVideo] = useState<VideoEntry | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [waveKey, setWaveKey] = useState<number>(0);
  const [waveVisible, setWaveVisible] = useState<boolean>(false);

  // Scroll-spy to keep floating pill nav indicator in sync with visible section
  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId: string | null = null;
        let bestRatio = 0;
        for (const id of TRACKED_SECTIONS) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Non-blocking blooming sakura wave overlay triggered by primary click bursts
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timeoutId: number | undefined;

    const handleBurst = () => {
      if (motionQuery.matches) return;
      setWaveKey((prev) => prev + 1);
      setWaveVisible(true);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setWaveVisible(false);
      }, 600);
    };

    window.addEventListener(PETAL_BURST_EVENT, handleBurst);
    return () => {
      window.removeEventListener(PETAL_BURST_EVENT, handleBurst);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Fixed atmospheric cherry-blossom background */}
      <div
        aria-hidden="true"
        className="sakura-landscape-bg fixed inset-0 z-0 pointer-events-none"
      />

      {/* Lightweight interactive HTML5 cherry blossom particle layer */}
      <PetalCanvas enabled />

      {/* Non-blocking blooming sakura wave overlay */}
      {waveVisible && (
        <div
          key={waveKey}
          id="sakura-wave-overlay"
          aria-hidden="true"
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bloom-wave-active"
        >
          <div className="w-72 h-72 rounded-full bg-[#FFB7C5]/50 blur-2xl" />
        </div>
      )}

      {/* Main content layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
        />

        <main className="flex-1">
          <HeroSection
            stats={stats}
            portraitDataUrl={portraitDataUrl}
            onNavigateSection={handleNavigateSection}
          />

          <SocialAndShowcase
            stats={stats}
            videos={videos}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onOpenVideo={setPreviewVideo}
          />

          <AboutAndCollab
            stats={stats}
            portraitDataUrl={portraitDataUrl}
            onNavigateSection={handleNavigateSection}
          />

          <ConnectAndFooter />
        </main>
      </div>

      {/* Preview Modal */}
      <VideoPreviewModal
        video={previewVideo}
        onClose={() => setPreviewVideo(null)}
      />
    </div>
  );
}
