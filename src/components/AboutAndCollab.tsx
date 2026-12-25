import { useState } from 'react';
import {
  Camera,
  Check,
  Clapperboard,
  Handshake,
  Megaphone,
  Package,
  Sparkles,
  Store,
  Video,
} from 'lucide-react';
import {
  COLLABORATION_SERVICES,
  CREATOR_PROFILE,
  type CollaborationService,
  type CreatorStats,
} from '../data/creatorData';
import { buildWhatsAppUrl } from '../utils/portfolioLogic';
import { dispatchPetalBurst } from './PetalCanvas';
import { SakuraEmblem } from './SakuraIcons';
import { ScrollReveal } from './ScrollReveal';

function ServiceIcon({ iconKey }: { iconKey: CollaborationService['iconKey'] }) {
  const cls = 'w-5 h-5';
  switch (iconKey) {
    case 'reel':
      return <Clapperboard className={cls} />;
    case 'video':
      return <Video className={cls} />;
    case 'megaphone':
      return <Megaphone className={cls} />;
    case 'package':
      return <Package className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'camera':
      return <Camera className={cls} />;
    case 'store':
      return <Store className={cls} />;
    case 'handshake':
      return <Handshake className={cls} />;
  }
}

interface AboutAndCollabProps {
  stats: CreatorStats;
  portraitDataUrl: string | null;
  onNavigateSection: (sectionId: string) => void;
}

export function AboutAndCollab({
  stats,
  portraitDataUrl,
  onNavigateSection,
}: AboutAndCollabProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const portraitSrc = portraitDataUrl || CREATOR_PROFILE.profileImageUrl;
  const whatsappUrl = buildWhatsAppUrl();

  const handleBurst = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    dispatchPetalBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
  };

  return (
    <>
      {/* About Binoti — Sakura Bloom Story & Media Kit */}
      <section
        id="about"
        className="scroll-mt-24 max-w-[1120px] mx-auto px-4 sm:px-5 py-8 sm:py-12 flex flex-col gap-6"
      >
        <ScrollReveal>
          <div className="sakura-glass p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Portrait */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[300px] sm:max-w-[340px] aspect-[4/5] rounded-[24px] overflow-hidden border-4 border-[#FFFDF9] shadow-[0_18px_38px_-16px_rgba(194,24,91,0.28)] bg-[#FFF0F5]">
                {portraitSrc && !portraitFailed ? (
                  <img
                    src={portraitSrc}
                    alt="Binoti creator photograph among cherry blossoms"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-[50%_20%] scale-105"
                  />
                ) : (
                  <img
                    src="/src/assets/images/sakura_vlog_morning_1798177040175.jpg"
                    alt="Warm cup of chai beside a linen journal and cherry blossom branch"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <p className="text-center text-xs font-medium tracking-wide text-[#6B535F] mt-3.5">
                {CREATOR_PROFILE.location} · Hindi &amp; Bengali
              </p>
            </div>

            {/* Story copy */}
            <div className="md:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 eyebrow-label">
                <SakuraEmblem className="w-4 h-4 shrink-0" />
                <span>About &amp; Media Kit</span>
              </div>

              <div className="space-y-1.5">
                <h2 className="heading-section text-balance">
                  Story &amp; Creative{' '}
                  <em className="italic font-semibold text-[#C2185B]">Journey</em>
                </h2>
                <p className="text-sm font-medium text-[#6B535F]">
                  {CREATOR_PROFILE.location} · Lifestyle &amp; Daily Vlogging
                </p>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#2E1F27]/90 max-w-[62ch] text-pretty">
                {CREATOR_PROFILE.storyParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 mt-1 border-t border-[#E1BEC4]/75">
                <p className="eyebrow-label text-[11px] mb-1.5">Content Pillars</p>
                <p className="text-sm text-[#6B535F] leading-[1.7]">
                  {CREATOR_PROFILE.interestTags.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3 Frosted Glass Audience Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          <ScrollReveal delayMs={0} className="h-full">
            <article className="sakura-glass p-6 sm:p-7 h-full flex flex-col gap-1.5">
              <p className="font-serif-display text-[clamp(2rem,3vw,2.75rem)] font-bold leading-tight text-[#C2185B] tabular-nums">
                {stats.instagramFollowers}
              </p>
              <h3 className="text-base font-semibold text-[#2E1F27]">
                Instagram Followers
              </h3>
              <p className="text-sm text-[#6B535F]">{CREATOR_PROFILE.handle}</p>
            </article>
          </ScrollReveal>

          <ScrollReveal delayMs={80} className="h-full">
            <article className="sakura-glass p-6 sm:p-7 h-full flex flex-col gap-1.5">
              <p className="font-serif-display text-[clamp(2rem,3vw,2.75rem)] font-bold leading-tight text-[#C2185B] tabular-nums">
                {stats.facebookFollowers}
              </p>
              <h3 className="text-base font-semibold text-[#2E1F27]">
                Facebook Followers
              </h3>
              <p className="text-sm text-[#6B535F]">Daily vlogs &amp; video community</p>
            </article>
          </ScrollReveal>

          <ScrollReveal delayMs={160} className="h-full">
            <article className="sakura-glass p-6 sm:p-7 h-full flex flex-col gap-1.5">
              <p className="font-serif-display text-[clamp(2rem,3vw,2.75rem)] font-bold leading-tight text-[#C2185B] tabular-nums">
                {stats.reportedVideoViews}
              </p>
              <h3 className="text-base font-semibold text-[#2E1F27]">
                Reported Video Views
              </h3>
              <p className="text-sm text-[#6B535F]">Self-reported cumulative views</p>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* Brand Collaboration Services */}
      <section
        id="collaborate"
        className="scroll-mt-24 max-w-[1120px] mx-auto px-4 sm:px-5 py-8 sm:py-12 flex flex-col gap-6"
      >
        <ScrollReveal>
          <div className="sakura-glass p-6 sm:p-10 flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <p className="eyebrow-label">Work With Binoti</p>
              <h2 className="heading-section text-balance">
                Let&apos;s Create Something{' '}
                <em className="italic font-semibold text-[#C2185B]">Beautiful</em>{' '}
                Together.
              </h2>
              <p className="body-editorial mt-0.5">
                Are you a brand, business or business owner looking to connect with an
                engaged community through relatable short-form content? I&apos;d love to
                explore creative opportunities together.
              </p>
            </div>

            {/* 8 #FFF0F5 Service Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {COLLABORATION_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="rounded-[20px] bg-[#FFF0F5] border border-[#E1BEC4] p-5 flex flex-col gap-2.5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-full bg-[#FFD9DF] text-[#C2185B] flex items-center justify-center shrink-0">
                      <ServiceIcon iconKey={service.iconKey} />
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#6B535F] tabular-nums">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-[1.06rem] font-semibold text-[#2E1F27] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#6B535F] leading-[1.65]">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Why Collaborate + Rates on Request */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <ScrollReveal delayMs={0} className="lg:col-span-7 h-full">
            <div className="sakura-glass p-6 sm:p-8 h-full flex flex-col justify-center">
              <p className="eyebrow-label mb-2">Partnership Highlights</p>
              <h3 className="heading-subsection mb-5">
                Why collaborate with{' '}
                <em className="italic font-semibold text-[#C2185B]">Binoti?</em>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-sm text-[#2E1F27]/90 leading-[1.6]">
                {CREATOR_PROFILE.whyCollaborate.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#C2185B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={90} className="lg:col-span-5 h-full">
            <div className="sakura-glass p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div>
                <p className="eyebrow-label">Pricing</p>
                <h3 className="heading-subsection mt-2 text-balance">
                  Collaboration Rates Available on Request
                </h3>
                <p className="text-sm text-[#6B535F] leading-[1.7] mt-3 max-w-[46ch]">
                  Every campaign is tailored to your deliverables, language preference
                  (Hindi or Bengali), and timeline. Reach out to discuss custom packages.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleBurst}
                  className="btn-sakura min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#C2185B] text-white text-sm font-semibold shadow-sm hover:bg-[#a9154f] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
                >
                  <span className="btn-label-lift">Request Collaboration Details</span>
                </a>
                <button
                  type="button"
                  onClick={(e) => {
                    handleBurst(e);
                    onNavigateSection('connect');
                  }}
                  className="text-sm font-semibold text-[#C2185B] hover:underline py-2"
                >
                  View all contacts
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
