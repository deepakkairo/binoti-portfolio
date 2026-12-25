import { ArrowUp, Mail } from 'lucide-react';
import { CREATOR_PROFILE } from '../data/creatorData';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/portfolioLogic';
import { dispatchPetalBurst } from './PetalCanvas';
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './SakuraIcons';
import { ScrollReveal } from './ScrollReveal';

export function ConnectAndFooter() {
  const whatsappUrl = buildWhatsAppUrl();
  const mailtoUrl = buildMailtoUrl();
  const currentYear = new Date().getFullYear();

  const handleBurst = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    dispatchPetalBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
  };

  const scrollToTop = (event: React.MouseEvent<HTMLButtonElement>) => {
    handleBurst(event);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Connect & Collaborate Glass Section */}
      <section
        id="connect"
        className="scroll-mt-24 max-w-[1120px] mx-auto px-4 sm:px-5 pt-8 sm:pt-12 pb-10 sm:pb-14"
      >
        <ScrollReveal>
          <div className="sakura-glass p-6 sm:p-10 flex flex-col gap-7">
            <div className="flex flex-col gap-2 max-w-xl">
              <p className="eyebrow-label">Let&apos;s Connect</p>
              <h2 className="heading-section text-balance">
                Connect &amp;{' '}
                <em className="italic font-semibold text-[#C2185B]">Collaborate</em>
              </h2>
              <p className="body-editorial text-pretty">
                Open for paid promotions, product collaborations, local business
                partnerships, and brand enquiries across Instagram and Facebook.
              </p>
            </div>

            {/* 3 Interactive Frosted Blush Channel Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleBurst}
                className="btn-sakura rounded-[24px] bg-[#FFF0F5] border border-[#E1BEC4] p-5 flex items-center gap-4 text-left hover:bg-[#FFD9DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
              >
                <span className="w-11 h-11 rounded-full bg-[#C2185B] text-white flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="btn-label-lift text-base font-semibold text-[#2E1F27]">
                    WhatsApp
                  </span>
                  <span className="text-sm text-[#6B535F] tabular-nums truncate">
                    {CREATOR_PROFILE.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={mailtoUrl}
                onClick={handleBurst}
                className="btn-sakura rounded-[24px] bg-[#FFF0F5] border border-[#E1BEC4] p-5 flex items-center gap-4 text-left hover:bg-[#FFD9DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
              >
                <span className="w-11 h-11 rounded-full bg-[#C2185B] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="btn-label-lift text-base font-semibold text-[#2E1F27]">
                    Email
                  </span>
                  <span className="text-sm text-[#6B535F] truncate">
                    {CREATOR_PROFILE.email}
                  </span>
                </div>
              </a>

              <a
                href={CREATOR_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleBurst}
                className="btn-sakura rounded-[24px] bg-[#FFF0F5] border border-[#E1BEC4] p-5 flex items-center gap-4 text-left hover:bg-[#FFD9DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
              >
                <span className="w-11 h-11 rounded-full bg-[#C2185B] text-white flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-5 h-5" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="btn-label-lift text-base font-semibold text-[#2E1F27]">
                    Instagram DM
                  </span>
                  <span className="text-sm text-[#6B535F] truncate">
                    {CREATOR_PROFILE.handle}
                  </span>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E1BEC4]/65">
              <a
                href={CREATOR_PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleBurst}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#6B535F] hover:text-[#C2185B] transition-colors py-1"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Or connect on Facebook</span>
              </a>
              <span className="text-xs text-[#6B535F]">
                Direct response via WhatsApp, Email, or DM
              </span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Compact Frosted Glass Pill Footer */}
      <footer className="max-w-[1120px] mx-auto px-4 sm:px-5 pb-10">
        <div className="sakura-glass rounded-full px-5 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 text-xs font-medium text-[#6B535F]">
            <img
              src="/assets/binoti-logo.png"
              alt="Binoti"
              className="h-6 sm:h-7 w-auto object-contain mx-auto sm:mx-0 select-none"
            />
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Lifestyle &amp; Daily Vlogging · Bhiwadi</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>&copy; {currentYear}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#6B535F]">
            <a
              href={CREATOR_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2185B] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={CREATOR_PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2185B] transition-colors"
            >
              Facebook
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={mailtoUrl}
              className="hover:text-[#C2185B] transition-colors"
            >
              Email
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2185B] transition-colors"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="btn-sakura ml-1 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF0F5] border border-[#E1BEC4] text-xs font-semibold text-[#C2185B] hover:bg-[#FFD9DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
            >
              <ArrowUp className="w-3 h-3" />
              <span className="btn-label-lift">Top</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
