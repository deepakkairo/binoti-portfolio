import { Eye, Heart, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CREATOR_PROFILE, type CreatorStats } from '../data/creatorData';
import { dispatchPetalBurst } from './PetalCanvas';
import { SakuraEmblem } from './SakuraIcons';

interface HeroSectionProps {
  stats: CreatorStats;
  portraitDataUrl: string | null;
  onNavigateSection: (sectionId: string) => void;
}

const ROTATING_ROLES = [
  'Instagram Creator',
  'Facebook Storyteller',
  'Lifestyle & Daily Moments',
] as const;

function BlossomCtaIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="6.5" r="3.2" />
      <circle cx="17.2" cy="10.3" r="3.2" />
      <circle cx="15.2" cy="16.3" r="3.2" />
      <circle cx="8.8" cy="16.3" r="3.2" />
      <circle cx="6.8" cy="10.3" r="3.2" />
    </svg>
  );
}

export function HeroSection({
  stats,
  portraitDataUrl,
  onNavigateSection,
}: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [exitingRole, setExitingRole] = useState<string | null>(null);
  const portraitSrc = portraitDataUrl || CREATOR_PROFILE.profileImageUrl;

  // Rotating creator role subtitle every 2.8 seconds (honors reduced motion)
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let exitTimer: number | undefined;
    const intervalId = window.setInterval(() => {
      if (motionQuery.matches) return;
      setRoleIndex((prev) => {
        setExitingRole(ROTATING_ROLES[prev]);
        if (exitTimer !== undefined) window.clearTimeout(exitTimer);
        exitTimer = window.setTimeout(() => {
          setExitingRole(null);
        }, 440);
        return (prev + 1) % ROTATING_ROLES.length;
      });
    }, 2800);

    return () => {
      window.clearInterval(intervalId);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
    };
  }, []);

  const triggerBurst = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    dispatchPetalBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
  };

  return (
    <section
      id="home"
      className="relative scroll-mt-24 max-w-[1120px] mx-auto px-4 sm:px-5 pt-7 sm:pt-10 pb-10 sm:pb-14"
    >
      <div className="sakura-glass p-6 sm:p-10 md:p-12 lg:py-14 flex flex-col items-center text-center gap-6 sm:gap-7">
        {/* Circular Creator Portrait with Swaying Cherry Blossom Wreath */}
        <div
          className="hero-reveal relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 flex items-center justify-center"
          style={{ '--reveal-delay': '40ms' } as React.CSSProperties}
        >
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-gradient-to-br from-[#FFB7C5]/45 via-[#FFF0F5]/75 to-[#FFE8EB]/60 blur-2xl"
          />

          <svg
            aria-hidden="true"
            className="wreath-sway absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 220 220"
            fill="none"
          >
            <circle
              cx="110"
              cy="110"
              r="98"
              stroke="#C2185B"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeDasharray="8 6"
            />
            <g transform="translate(40,42)">
              <circle cx="0" cy="-6" r="5" fill="#FFB7C5" />
              <circle cx="6" cy="-2" r="5" fill="#FFD9DF" />
              <circle cx="4" cy="5" r="5" fill="#FFB7C5" />
              <circle cx="-4" cy="5" r="5" fill="#FFD9DF" />
              <circle cx="-6" cy="-2" r="5" fill="#FFB7C5" />
              <circle cx="0" cy="0" r="2.5" fill="#C2185B" />
            </g>
            <g transform="translate(182,58) scale(0.9)">
              <circle cx="0" cy="-6" r="5" fill="#FFD9DF" />
              <circle cx="6" cy="-2" r="5" fill="#FFB7C5" />
              <circle cx="4" cy="5" r="5" fill="#FFD9DF" />
              <circle cx="-4" cy="5" r="5" fill="#FFB7C5" />
              <circle cx="-6" cy="-2" r="5" fill="#FFB7C5" />
              <circle cx="0" cy="0" r="2.5" fill="#C2185B" />
            </g>
            <g transform="translate(168,180) scale(1.05)">
              <circle cx="0" cy="-6" r="5" fill="#FFB7C5" />
              <circle cx="6" cy="-2" r="5" fill="#FFB7C5" />
              <circle cx="4" cy="5" r="5" fill="#FFD9DF" />
              <circle cx="-4" cy="5" r="5" fill="#FFB7C5" />
              <circle cx="-6" cy="-2" r="5" fill="#FFD9DF" />
              <circle cx="0" cy="0" r="2.5" fill="#C2185B" />
            </g>
            <g transform="translate(46,168) scale(0.75)">
              <circle cx="0" cy="-6" r="5" fill="#FFD9DF" />
              <circle cx="6" cy="-2" r="5" fill="#FFB7C5" />
              <circle cx="4" cy="5" r="5" fill="#FFB7C5" />
              <circle cx="-4" cy="5" r="5" fill="#FFD9DF" />
              <circle cx="-6" cy="-2" r="5" fill="#FFB7C5" />
              <circle cx="0" cy="0" r="2.5" fill="#C2185B" />
            </g>
          </svg>

          <div className="relative w-[78%] h-[78%] rounded-full overflow-hidden border-4 border-[#FFFDF9] bg-[#FFF0F5] shadow-[0_18px_38px_-14px_rgba(194,24,91,0.34)] flex items-center justify-center">
            {portraitSrc && !portraitFailed ? (
              <img
                src={portraitSrc}
                alt="Binoti standing beneath blooming cherry blossom trees"
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="w-full h-full object-cover object-[50%_20%] scale-125"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-center px-4 bg-gradient-to-b from-[#FFFDF9] via-[#FFF0F5] to-[#FFE8EB]">
                <SakuraEmblem className="w-9 h-9 mb-1.5 opacity-90" />
                <span className="font-serif-display text-4xl font-semibold text-[#C2185B] leading-none">
                  B
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Heading, Animated Role Switcher, Tagline & Bio */}
        <div className="flex flex-col items-center gap-3.5 max-w-2xl w-full">
          <div className="hero-reveal-mask">
            <p
              className="hero-reveal eyebrow-label"
              style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            >
              {CREATOR_PROFILE.introLabel}
            </p>
          </div>

          <div className="hero-reveal-mask py-1">
            <h1
              className="hero-reveal heading-hero text-balance"
              style={{ '--reveal-delay': '190ms' } as React.CSSProperties}
            >
              Hello, I&apos;m{' '}
              <em className="italic font-semibold sakura-shimmer-text pr-1">
                Binoti.
              </em>
            </h1>
          </div>

          {/* Fixed-height animated role switcher (zero layout shift) */}
          <div
            className="hero-reveal relative h-8 w-full max-w-md overflow-hidden flex items-center justify-center"
            style={{ '--reveal-delay': '280ms' } as React.CSSProperties}
            aria-live="polite"
            data-testid="role-switcher"
          >
            {exitingRole && (
              <span
                key={`exit-${exitingRole}-${roleIndex}`}
                aria-hidden="true"
                className="role-word-exit absolute inset-x-0 text-center font-serif-display italic text-[1.15rem] sm:text-[1.3rem] font-medium text-[#C2185B]"
              >
                {exitingRole}
              </span>
            )}
            <span
              key={`active-${ROTATING_ROLES[roleIndex]}`}
              className="role-word-enter absolute inset-x-0 text-center font-serif-display italic text-[1.15rem] sm:text-[1.3rem] font-medium text-[#C2185B]"
            >
              {ROTATING_ROLES[roleIndex]}
            </span>
          </div>

          <p
            className="hero-reveal font-serif-display text-base sm:text-[1.12rem] font-medium text-[#2E1F27]/85 leading-snug text-balance"
            style={{ '--reveal-delay': '360ms' } as React.CSSProperties}
          >
            {CREATOR_PROFILE.tagline}
          </p>

          <p
            className="hero-reveal body-editorial text-pretty mt-0.5"
            style={{ '--reveal-delay': '440ms' } as React.CSSProperties}
          >
            {CREATOR_PROFILE.heroBio}
          </p>

          <p
            className="hero-reveal text-xs sm:text-[13px] font-medium tracking-wide text-[#6B535F] mt-1"
            style={{ '--reveal-delay': '520ms' } as React.CSSProperties}
          >
            {CREATOR_PROFILE.location}
            <span aria-hidden="true" className="text-[#C2185B] mx-2">
              ·
            </span>
            Hindi &amp; Bengali Creator
          </p>
        </div>

        {/* Blush Community Reach Pills */}
        <div
          className="hero-reveal flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1"
          style={{ '--reveal-delay': '590ms' } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD9DF] text-[#2E1F27] border border-[#E1BEC4]">
            <Heart className="w-4 h-4 text-[#C2185B] shrink-0" aria-hidden="true" />
            <span
              data-testid="stat-instagram"
              className="text-[13px] font-semibold tabular-nums"
            >
              {stats.instagramFollowers} Instagram Followers
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD9DF] text-[#2E1F27] border border-[#E1BEC4]">
            <Users className="w-4 h-4 text-[#C2185B] shrink-0" aria-hidden="true" />
            <span
              data-testid="stat-facebook"
              className="text-[13px] font-semibold tabular-nums"
            >
              {stats.facebookFollowers} Facebook Followers
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFD9DF] text-[#2E1F27] border border-[#E1BEC4]">
            <Eye className="w-4 h-4 text-[#C2185B] shrink-0" aria-hidden="true" />
            <span
              data-testid="stat-views"
              className="text-[13px] font-semibold tabular-nums"
            >
              {stats.reportedVideoViews} Reported Views
            </span>
          </span>
        </div>

        {/* Side-by-Side Springy CTA Buttons */}
        <div
          className="hero-reveal flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full pt-1"
          style={{ '--reveal-delay': '670ms' } as React.CSSProperties}
        >
          <a
            href={CREATOR_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerBurst}
            className="btn-sakura min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C2185B] text-white text-[15px] font-semibold shadow-md hover:bg-[#a9154f] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-2"
          >
            <BlossomCtaIcon className="w-4 h-4 sakura-btn-blossom shrink-0" />
            <span className="btn-label-lift">Follow on Instagram</span>
          </a>

          <a
            href={CREATOR_PROFILE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerBurst}
            className="btn-sakura min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFF0F5] text-[#2E1F27] border border-[#E1BEC4] text-[15px] font-semibold shadow-sm hover:bg-[#FFD9DF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-2"
          >
            <BlossomCtaIcon className="w-4 h-4 text-[#C2185B] sakura-btn-blossom shrink-0" />
            <span className="btn-label-lift">Watch on Facebook</span>
          </a>

          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              triggerBurst(e);
              onNavigateSection('connect');
            }}
            className="btn-sakura min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/85 text-[#C2185B] border border-[#FFB7C5] text-[15px] font-semibold hover:bg-[#FFF0F5] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-2"
          >
            <span className="btn-label-lift">Collaborate With Me</span>
          </a>
        </div>
      </div>
    </section>
  );
}
