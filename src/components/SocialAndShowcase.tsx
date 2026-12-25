import { ArrowUpRight, Film, Play } from 'lucide-react';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  CREATOR_PROFILE,
  VIDEO_CATEGORIES,
  type CreatorStats,
  type VideoCategory,
  type VideoEntry,
} from '../data/creatorData';
import { filterVideosByCategory } from '../utils/portfolioLogic';
import { dispatchPetalBurst } from './PetalCanvas';
import { FacebookIcon, InstagramIcon, SakuraEmblem } from './SakuraIcons';
import { ScrollReveal } from './ScrollReveal';

interface SocialAndShowcaseProps {
  stats: CreatorStats;
  videos: VideoEntry[];
  activeCategory: VideoCategory;
  onSelectCategory: (category: VideoCategory) => void;
  onOpenVideo: (video: VideoEntry) => void;
}

interface IndicatorStyle {
  width: number;
  height: number;
  x: number;
  y: number;
  ready: boolean;
}

export function SocialAndShowcase({
  stats,
  videos,
  activeCategory,
  onSelectCategory,
  onOpenVideo,
}: SocialAndShowcaseProps) {
  const filteredVideos = filterVideosByCategory(videos, activeCategory);
  const filterBarRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Map<VideoCategory, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState<IndicatorStyle>({
    width: 0,
    height: 0,
    x: 0,
    y: 0,
    ready: false,
  });

  const updateIndicator = useCallback(() => {
    const bar = filterBarRef.current;
    const activeBtn = tabRefs.current.get(activeCategory);
    if (!bar || !activeBtn) return;

    const barRect = bar.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const borderLeft = bar.clientLeft || 0;
    const borderTop = bar.clientTop || 0;

    setIndicator({
      width: btnRect.width,
      height: btnRect.height,
      x: btnRect.left - barRect.left - borderLeft,
      y: btnRect.top - barRect.top - borderTop,
      ready: true,
    });
  }, [activeCategory]);

  useLayoutEffect(() => {
    updateIndicator();
    const raf = window.requestAnimationFrame(updateIndicator);
    window.addEventListener('resize', updateIndicator, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator]);

  const handleBurst = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    dispatchPetalBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
  };

  return (
    <>
      {/* Social Media Presence */}
      <section
        id="social"
        className="scroll-mt-24 max-w-[1120px] mx-auto px-4 sm:px-5 py-8 sm:py-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {/* Instagram Card */}
          <ScrollReveal delayMs={0} className="h-full">
            <article className="sakura-glass sakura-card-glow p-6 sm:p-8 h-full flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-12 h-12 rounded-full bg-[#FFD9DF] border border-[#E1BEC4] text-[#C2185B] flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="heading-subsection">Instagram</h2>
                    <p className="text-sm text-[#6B535F] mt-0.5">
                      {CREATOR_PROFILE.handle} · Followers
                    </p>
                  </div>
                </div>
                <span className="font-serif-display text-2xl sm:text-3xl font-bold text-[#C2185B] tabular-nums">
                  {stats.instagramFollowers}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[15px] text-[#2E1F27]/90 leading-[1.65]">
                  Reels, short videos and everyday lifestyle moments.
                </p>
                <a
                  href={CREATOR_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleBurst}
                  className="btn-sakura min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#C2185B] text-white text-[13px] font-semibold hover:bg-[#a9154f] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
                >
                  <span className="btn-label-lift">Follow on Instagram</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          </ScrollReveal>

          {/* Facebook Card */}
          <ScrollReveal delayMs={90} className="h-full">
            <article className="sakura-glass sakura-card-glow p-6 sm:p-8 h-full flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-12 h-12 rounded-full bg-[#FFD9DF] border border-[#E1BEC4] text-[#C2185B] flex items-center justify-center shrink-0">
                    <FacebookIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="heading-subsection">Facebook</h2>
                    <p className="text-sm text-[#6B535F] mt-0.5">Community Followers</p>
                  </div>
                </div>
                <span className="font-serif-display text-2xl sm:text-3xl font-bold text-[#C2185B] tabular-nums">
                  {stats.facebookFollowers}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[15px] text-[#2E1F27]/90 leading-[1.65]">
                  Daily videos, vlogs and shared experiences.
                </p>
                <a
                  href={CREATOR_PROFILE.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleBurst}
                  className="btn-sakura min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#FFF0F5] border border-[#E1BEC4] text-[#2E1F27] text-[13px] font-semibold hover:bg-[#FFD9DF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
                >
                  <span className="btn-label-lift">Follow on Facebook</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Content — Vlogs & Reels */}
      <section
        id="vlogs"
        className="scroll-mt-24 max-w-[1120px] mx-auto px-4 sm:px-5 py-8 sm:py-12 flex flex-col gap-6 sm:gap-8"
      >
        {/* Glass Header + Single-Row Sliding Pill Filter Bar */}
        <ScrollReveal>
          <div className="sakura-glass p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-lg">
              <p className="eyebrow-label">Featured Content</p>
              <h2 className="heading-section text-balance">
                Little Moments, <em className="italic font-semibold text-[#C2185B]">Big Memories</em>
              </h2>
              <p className="body-editorial text-pretty">
                Explore my latest Instagram Reels, everyday experiences and creative
                moments.
              </p>
            </div>

            <div
              ref={filterBarRef}
              role="tablist"
              aria-label="Filter videos by category"
              className="relative inline-flex flex-wrap lg:flex-nowrap items-center gap-1 p-1.5 rounded-2xl sm:rounded-full bg-[#FFF0F5] border border-[#E1BEC4] self-start lg:self-auto lg:shrink-0"
            >
              {/* Animated sliding active rose pill */}
              <div
                aria-hidden="true"
                className="spring-indicator absolute top-0 left-0 rounded-full bg-[#C2185B] shadow-sm pointer-events-none"
                style={{
                  width: indicator.width,
                  height: indicator.height,
                  transform: `translate(${indicator.x}px, ${indicator.y}px)`,
                  opacity: indicator.ready ? 1 : 0,
                }}
              />

              {VIDEO_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      if (el) {
                        tabRefs.current.set(category, el);
                      } else {
                        tabRefs.current.delete(category);
                      }
                    }}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={(e) => {
                      handleBurst(e);
                      onSelectCategory(category);
                    }}
                    className={`relative z-10 min-h-[36px] px-3 sm:px-3.5 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] ${
                      active
                        ? 'text-white'
                        : 'text-[#2E1F27] hover:text-[#C2185B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Video Gallery Grid — Nested Radius 24px card / 16px thumbnail */}
        {filteredVideos.length === 0 ? (
          <ScrollReveal>
            <div className="sakura-glass p-10 text-center flex flex-col items-center gap-3">
              <SakuraEmblem className="w-8 h-8 opacity-85" />
              <p className="heading-subsection">No videos in this category yet</p>
              <p className="text-sm text-[#6B535F] max-w-sm leading-[1.65]">
                Switch back to All to browse all of Binoti&apos;s featured Instagram Reels.
              </p>
              <button
                type="button"
                onClick={(e) => {
                  handleBurst(e);
                  onSelectCategory('All');
                }}
                className="btn-sakura mt-1 px-5 py-2.5 rounded-full bg-[#C2185B] text-white text-sm font-semibold"
              >
                <span className="btn-label-lift">Show All Reels</span>
              </button>
            </div>
          </ScrollReveal>
        ) : (
          <div
            data-testid="video-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {filteredVideos.map((video, index) => (
              <ScrollReveal key={video.id} delayMs={Math.min(index * 70, 280)} className="h-full">
                <article className="sakura-glass sakura-card-glow p-4 h-full flex flex-col gap-4 group">
                  {/* Nested 16px rounded thumbnail */}
                  <button
                    type="button"
                    onClick={(e) => {
                      handleBurst(e);
                      onOpenVideo(video);
                    }}
                    aria-label={`Preview ${video.title}`}
                    className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-[#FFE8EB] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
                  >
                    {video.thumbnail ? (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#C2185B]/75">
                        <Film className="w-8 h-8 mb-2" />
                        <span className="text-xs font-medium">Featured reel</span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-[#2E1F27]/12 transition-colors group-hover:bg-[#2E1F27]/20 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#FFFDF9]/92 text-[#C2185B] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-110">
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </span>
                    </div>

                    {/* Bottom-right duration/label pill */}
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#FFFDF9]/92 text-[#2E1F27] text-xs font-semibold tabular-nums shadow-sm">
                      {video.platform} Reel
                    </span>
                  </button>

                  {/* Card copy */}
                  <div className="px-1 flex flex-col flex-1 gap-1.5">
                    <h3 className="font-serif-display text-[1.15rem] font-semibold text-[#2E1F27] leading-snug">
                      {video.title}
                    </h3>
                    <p className="text-sm text-[#6B535F] leading-[1.65] flex-1">
                      {video.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-3 mt-1 border-t border-[#E1BEC4]/70">
                      <span className="text-xs font-medium text-[#6B535F]">
                        {video.category}
                      </span>
                      <a
                        href={video.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleBurst}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#C2185B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] rounded"
                      >
                        <span>Watch Reel</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
