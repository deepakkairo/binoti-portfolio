import {
  COLLABORATION_SERVICES,
  CREATOR_PROFILE,
  type CreatorStats,
  type VideoCategory,
  type VideoEntry,
} from '../data/creatorData';

export const MAX_ACTIVE_PARTICLES = 45;

export function filterVideosByCategory(
  videos: VideoEntry[],
  category: VideoCategory
): VideoEntry[] {
  if (category === 'All') {
    return videos;
  }
  return videos.filter((video) => video.category === category);
}

export function sanitizeExternalUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function validateStats(input: CreatorStats): {
  valid: boolean;
  errors: Partial<Record<keyof CreatorStats, string>>;
  normalized: CreatorStats;
} {
  const normalized: CreatorStats = {
    instagramFollowers: input.instagramFollowers.trim(),
    facebookFollowers: input.facebookFollowers.trim(),
    reportedVideoViews: input.reportedVideoViews.trim(),
  };

  const errors: Partial<Record<keyof CreatorStats, string>> = {};

  if (!normalized.instagramFollowers) {
    errors.instagramFollowers = 'Enter your Instagram follower count (e.g. 350+).';
  }
  if (!normalized.facebookFollowers) {
    errors.facebookFollowers = 'Enter your Facebook follower count (e.g. 1,400+).';
  }
  if (!normalized.reportedVideoViews) {
    errors.reportedVideoViews = 'Enter reported video views (e.g. 4,000+).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalized,
  };
}

export function validateVideoDraft(draft: {
  title: string;
  description: string;
  videoUrl: string;
}): {
  valid: boolean;
  errors: { title?: string; description?: string; videoUrl?: string };
  safeUrl: string;
} {
  const errors: { title?: string; description?: string; videoUrl?: string } = {};
  const title = draft.title.trim();
  const description = draft.description.trim();
  const rawUrl = draft.videoUrl.trim();

  if (!title) {
    errors.title = 'Please provide a video title.';
  }
  if (!description) {
    errors.description = 'Please add a short description.';
  }

  let safeUrl = '';
  if (rawUrl) {
    const validated = sanitizeExternalUrl(rawUrl);
    if (!validated) {
      errors.videoUrl = 'Enter a valid https:// or http:// link, or leave blank.';
    } else {
      safeUrl = validated;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    safeUrl,
  };
}

export function buildWhatsAppUrl(
  phoneDigits: string = CREATOR_PROFILE.whatsappNumber,
  message: string = CREATOR_PROFILE.whatsappPrefill
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(
  email: string = CREATOR_PROFILE.email,
  subject: string = CREATOR_PROFILE.emailSubject
): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function clampParticleCount(
  currentLength: number,
  maxAllowed: number = MAX_ACTIVE_PARTICLES
): number {
  const remaining = maxAllowed - currentLength;
  return remaining > 0 ? remaining : 0;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface StandaloneExportPayload {
  stats: CreatorStats;
  videos: VideoEntry[];
  portraitDataUrl: string | null;
}

export function generateStandalonePortfolioHtml(
  payload: StandaloneExportPayload
): string {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();
  const mailtoUrl = buildMailtoUrl();
  const portraitSrc =
    payload.portraitDataUrl && payload.portraitDataUrl.startsWith('data:image/')
      ? payload.portraitDataUrl
      : '';

  const serviceCards = COLLABORATION_SERVICES.map(
    (s) => `
      <div class="card">
        <div class="kicker">${escapeHtml(s.number)}.</div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.description)}</p>
      </div>`
  ).join('');

  const videoCards = payload.videos
    .map((v) => {
      const safeLink = sanitizeExternalUrl(v.videoUrl);
      const actionHtml = safeLink
        ? `<a class="btn-outline" href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer">Watch on ${escapeHtml(v.platform)}</a>`
        : `<span class="meta">Placeholder — add video URL before publishing</span>`;
      const thumbHtml =
        v.thumbnail && v.thumbnail.startsWith('data:image/')
          ? `<img src="${v.thumbnail}" alt="${escapeHtml(v.title)}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;margin-bottom:14px;" />`
          : `<div style="width:100%;aspect-ratio:4/3;border-radius:16px;background:linear-gradient(135deg,#FFF0F5,#FFE4EC);display:flex;align-items:center;justify-content:center;color:#C2185B;font-size:13px;margin-bottom:14px;">${escapeHtml(v.platform)} Showcase Slot</div>`;
      return `
      <div class="card">
        ${thumbHtml}
        <div class="meta">${escapeHtml(v.platform)} &middot; ${escapeHtml(v.category)}</div>
        <h3>${escapeHtml(v.title)}</h3>
        <p>${escapeHtml(v.description)}</p>
        <div style="margin-top:12px;">${actionHtml}</div>
      </div>`;
    })
    .join('');

  const portraitHtml = portraitSrc
    ? `<img src="${portraitSrc}" alt="Binoti creator portrait" class="portrait" />`
    : `<div class="portrait-empty"><span>B</span><small>Add Binoti's portrait inside the portfolio editor before exporting</small></div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Binoti — Lifestyle &amp; Vlogging Creator Portfolio</title>
<meta name="description" content="Official creator portfolio for Binoti, lifestyle and daily vlog creator in Hindi and Bengali from Bhiwadi, Rajasthan." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  :root { --cream:#FFFDF9; --blush:#FFF0F5; --pink:#FFB7C5; --rose:#C2185B; --ink:#3D2C35; --muted:#6F5A64; }
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--cream);color:var(--ink);line-height:1.65;background-image:radial-gradient(ellipse 70% 50% at 12% 8%,#FFF0F5,transparent 65%),radial-gradient(ellipse 60% 45% at 90% 30%,#FFE6EE,transparent 65%)}
  h1,h2,h3{font-family:'Playfair Display',Georgia,serif;line-height:1.2}
  a{color:inherit;text-decoration:none}
  .wrap{max-width:1120px;margin:0 auto;padding:0 20px}
  header{position:sticky;top:12px;z-index:20;margin:12px auto 0;max-width:1120px;padding:0 16px}
  .nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 22px;border-radius:999px;background:rgba(255,253,249,.86);backdrop-filter:blur(12px);border:1px solid rgba(255,183,197,.6)}
  .nav-links{display:flex;gap:20px;font-size:14px;color:var(--muted)}
  .nav-links a:hover{color:var(--rose)}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 22px;border-radius:999px;background:var(--rose);color:#fff;font-weight:600;font-size:14px;transition:transform .18s ease}
  .btn:hover{transform:scale(1.04)}
  .btn-outline{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 20px;border-radius:999px;border:1px solid var(--pink);background:rgba(255,255,255,.78);color:var(--ink);font-weight:600;font-size:14px}
  section{padding:64px 0}
  .hero{display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center;padding-top:48px}
  h1{font-size:clamp(2.4rem,5vw,4rem);margin:12px 0}
  .sub{font-size:clamp(1.1rem,2vw,1.35rem);color:var(--rose);font-family:'Playfair Display',Georgia,serif;margin-bottom:16px}
  .meta{font-size:13px;color:var(--muted);margin-bottom:8px}
  .portrait{width:100%;max-width:340px;aspect-ratio:1/1;object-fit:cover;border-radius:999px;border:6px solid #fff;box-shadow:0 20px 44px -18px rgba(194,24,91,.35);display:block;margin:0 auto}
  .portrait-empty{width:100%;max-width:340px;aspect-ratio:1/1;border-radius:999px;background:var(--blush);border:2px dashed var(--pink);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px;margin:0 auto;color:var(--rose)}
  .portrait-empty span{font-family:'Playfair Display',Georgia,serif;font-size:4rem}
  .metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:32px}
  .card{background:rgba(255,253,249,.78);backdrop-filter:blur(12px);border:1px solid rgba(255,183,197,.5);border-radius:24px;padding:24px;box-shadow:0 12px 30px -16px rgba(194,24,91,.16)}
  .stat{font-family:'Playfair Display',Georgia,serif;font-size:2rem;color:var(--rose);font-variant-numeric:tabular-nums}
  .grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
  .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .kicker{font-size:13px;color:var(--rose);font-weight:600;margin-bottom:6px}
  footer{padding:36px 0;border-top:1px solid rgba(255,183,197,.45);text-align:center;font-size:14px;color:var(--muted)}
  #petals{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10}
  @media(max-width:900px){.hero,.grid-2,.grid-4,.metrics{grid-template-columns:1fr}.nav-links{display:none}}
</style>
</head>
<body>
<canvas id="petals" aria-hidden="true"></canvas>
<header>
  <div class="nav">
    <a href="#home" style="font-family:'Playfair Display',Georgia,serif;font-size:1.3rem;font-weight:700;color:var(--rose)">Binoti</a>
    <nav class="nav-links">
      <a href="#home">Home</a><a href="#vlogs">Vlogs</a><a href="#about">About</a><a href="#collaborate">Collaborate</a><a href="#connect">Connect</a>
    </nav>
    <a href="#connect" class="btn">Let's Work Together</a>
  </div>
</header>
<main class="wrap">
  <section id="home">
    <div class="hero">
      <div>
        <div class="meta">${escapeHtml(CREATOR_PROFILE.introLabel)}</div>
        <h1>Hello, I'm Binoti.</h1>
        <div class="sub">${escapeHtml(CREATOR_PROFILE.tagline)}</div>
        <p style="color:var(--muted);margin-bottom:18px;max-width:58ch">${escapeHtml(CREATOR_PROFILE.heroBio)}</p>
        <div class="meta">${escapeHtml(CREATOR_PROFILE.location)} &middot; Hindi &amp; Bengali Creator</div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px">
          <a class="btn" href="${escapeHtml(CREATOR_PROFILE.instagramUrl)}" target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
          <a class="btn-outline" href="${escapeHtml(CREATOR_PROFILE.facebookUrl)}" target="_blank" rel="noopener noreferrer">Watch on Facebook</a>
          <a class="btn-outline" href="#connect">Collaborate With Me</a>
        </div>
      </div>
      <div>${portraitHtml}</div>
    </div>
    <div class="metrics">
      <div class="card"><div class="stat">${escapeHtml(payload.stats.instagramFollowers)}</div><div class="meta" style="margin:0">Instagram Followers</div></div>
      <div class="card"><div class="stat">${escapeHtml(payload.stats.facebookFollowers)}</div><div class="meta" style="margin:0">Facebook Followers</div></div>
      <div class="card"><div class="stat">${escapeHtml(payload.stats.reportedVideoViews)}</div><div class="meta" style="margin:0">Reported Video Views</div></div>
    </div>
  </section>
  <section id="social">
    <h2 style="font-size:2rem;margin-bottom:24px">Find Me Across Social Media</h2>
    <div class="grid-2">
      <div class="card"><h3>Instagram</h3><div class="meta">${escapeHtml(CREATOR_PROFILE.handle)} &middot; ${escapeHtml(payload.stats.instagramFollowers)} Followers</div><p style="margin:10px 0 18px;color:var(--muted)">Reels, short videos and lifestyle moments.</p><a class="btn" href="${escapeHtml(CREATOR_PROFILE.instagramUrl)}" target="_blank" rel="noopener noreferrer">Follow on Instagram</a></div>
      <div class="card"><h3>Facebook</h3><div class="meta">${escapeHtml(payload.stats.facebookFollowers)} Followers</div><p style="margin:10px 0 18px;color:var(--muted)">Daily videos, vlogs and shared experiences.</p><a class="btn" href="${escapeHtml(CREATOR_PROFILE.facebookUrl)}" target="_blank" rel="noopener noreferrer">Follow on Facebook</a></div>
    </div>
  </section>
  <section id="vlogs">
    <h2 style="font-size:2rem;margin-bottom:8px">Little Moments, Big Memories</h2>
    <p style="color:var(--muted);margin-bottom:24px">Explore my latest videos, everyday experiences and creative moments.</p>
    <div class="grid-2">${videoCards}</div>
  </section>
  <section id="about">
    <div class="card">
      <h2 style="font-size:2rem;margin-bottom:16px">A Little About Me</h2>
      ${CREATOR_PROFILE.storyParagraphs.map((p) => `<p style="color:var(--muted);margin-bottom:12px">${escapeHtml(p)}</p>`).join('')}
      <div class="meta" style="margin-top:16px">${CREATOR_PROFILE.interestTags.map(escapeHtml).join(' &middot; ')}</div>
    </div>
  </section>
  <section id="collaborate">
    <h2 style="font-size:2rem;margin-bottom:8px">Let's Create Something Beautiful Together.</h2>
    <p style="color:var(--muted);margin-bottom:24px">Collaboration Rates Available on Request.</p>
    <div class="grid-4">${serviceCards}</div>
    <div style="margin-top:24px"><a class="btn" href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer">Request Collaboration Details</a></div>
  </section>
  <section id="connect">
    <div class="card" style="background:linear-gradient(135deg,#FFF0F5,#FFFDF9)">
      <h2 style="font-size:2rem;margin-bottom:10px">Have a Collaboration in Mind?</h2>
      <p style="color:var(--muted);margin-bottom:22px">For brand partnerships, paid promotions and business enquiries, feel free to get in touch.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px">
        <a class="btn" href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp ${escapeHtml(CREATOR_PROFILE.whatsappDisplay)}</a>
        <a class="btn-outline" href="${escapeHtml(mailtoUrl)}">Email ${escapeHtml(CREATOR_PROFILE.email)}</a>
        <a class="btn-outline" href="${escapeHtml(CREATOR_PROFILE.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram DM</a>
        <a class="btn-outline" href="${escapeHtml(CREATOR_PROFILE.facebookUrl)}" target="_blank" rel="noopener noreferrer">Facebook Profile</a>
      </div>
    </div>
  </section>
</main>
<footer>
  <div class="wrap">Created with love, stories and little moments. &copy; ${year} Binoti.</div>
</footer>
<script>
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c=document.getElementById('petals'),x=c.getContext('2d');if(!x)return;
  let w=c.width=innerWidth,h=c.height=innerHeight;addEventListener('resize',()=>{w=c.width=innerWidth;h=c.height=innerHeight});
  const pts=Array.from({length:22},()=>({x:Math.random()*w,y:Math.random()*h,r:4+Math.random()*4,vy:.4+Math.random()*.8,vx:(Math.random()-.5)*.5,a:Math.random()*6.28}));
  (function loop(){x.clearRect(0,0,w,h);for(const p of pts){p.y+=p.vy;p.x+=p.vx+Math.sin(p.a)*.25;p.a+=.018;if(p.y>h+16){p.y=-16;p.x=Math.random()*w}x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle='rgba(255,183,197,.65)';x.beginPath();x.ellipse(0,0,p.r,p.r*.58,0,0,Math.PI*2);x.fill();x.restore()}requestAnimationFrame(loop)})();
})();
</script>
</body>
</html>`;
}
