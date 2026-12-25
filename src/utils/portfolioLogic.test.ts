import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  clampParticleCount,
  escapeHtml,
  filterVideosByCategory,
  generateStandalonePortfolioHtml,
  MAX_ACTIVE_PARTICLES,
  sanitizeExternalUrl,
  validateStats,
  validateVideoDraft,
} from './portfolioLogic';
import { DEFAULT_STATS, DEFAULT_VIDEOS } from '../data/creatorData';

test('filterVideosByCategory returns all items for All and filters specific categories', () => {
  assert.equal(filterVideosByCategory(DEFAULT_VIDEOS, 'All').length, 5);
  const reels = filterVideosByCategory(DEFAULT_VIDEOS, 'Instagram Reels');
  assert.equal(reels.length, 2);
  assert.ok(reels.every((item) => item.platform === 'Instagram'));
  const lifestyle = filterVideosByCategory(DEFAULT_VIDEOS, 'Lifestyle');
  assert.equal(lifestyle.length, 2);
  const dailyLife = filterVideosByCategory(DEFAULT_VIDEOS, 'Daily Life');
  assert.equal(dailyLife.length, 1);
  assert.ok(DEFAULT_VIDEOS.every((item) => item.videoUrl.startsWith('https://www.instagram.com/reel/')));
});

test('sanitizeExternalUrl accepts http/https and rejects javascript/data protocols', () => {
  assert.equal(
    sanitizeExternalUrl('https://www.instagram.com/ni.yati5443/'),
    'https://www.instagram.com/ni.yati5443/'
  );
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeExternalUrl('not-a-url'), null);
  assert.equal(sanitizeExternalUrl('   '), null);
});

test('validateStats catches empty fields and normalizes whitespace', () => {
  const validResult = validateStats({
    instagramFollowers: ' 500+ ',
    facebookFollowers: '1,800+',
    reportedVideoViews: '6,200+',
  });
  assert.equal(validResult.valid, true);
  assert.equal(validResult.normalized.instagramFollowers, '500+');

  const invalidResult = validateStats({
    instagramFollowers: '   ',
    facebookFollowers: '1,400+',
    reportedVideoViews: '',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.instagramFollowers);
  assert.ok(invalidResult.errors.reportedVideoViews);
  assert.equal(invalidResult.errors.facebookFollowers, undefined);
});

test('validateVideoDraft enforces title, description, and safe optional url', () => {
  const ok = validateVideoDraft({
    title: 'Festival Vlog',
    description: 'Highlights from our evening celebration.',
    videoUrl: 'https://www.instagram.com/ni.yati5443/',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.safeUrl, 'https://www.instagram.com/ni.yati5443/');

  const blankUrl = validateVideoDraft({
    title: 'Upcoming Reel',
    description: 'Coming soon.',
    videoUrl: '',
  });
  assert.equal(blankUrl.valid, true);
  assert.equal(blankUrl.safeUrl, '');

  const badUrl = validateVideoDraft({
    title: 'Bad Link',
    description: 'Testing safety.',
    videoUrl: 'javascript:evil()',
  });
  assert.equal(badUrl.valid, false);
  assert.ok(badUrl.errors.videoUrl);
});

test('buildWhatsAppUrl and buildMailtoUrl encode creator contact info accurately', () => {
  const wa = buildWhatsAppUrl();
  assert.ok(wa.startsWith('https://wa.me/919251153276?text='));
  assert.ok(decodeURIComponent(wa).includes('Hello Binoti'));

  const mail = buildMailtoUrl();
  assert.ok(mail.startsWith('mailto:binoti27@gmail.com?subject='));
  assert.ok(decodeURIComponent(mail).includes('Brand Collaboration Enquiry'));
});

test('clampParticleCount never exceeds configured cap', () => {
  assert.equal(clampParticleCount(30), MAX_ACTIVE_PARTICLES - 30);
  assert.equal(clampParticleCount(45), 0);
  assert.equal(clampParticleCount(60), 0);
});

test('escapeHtml and generateStandalonePortfolioHtml sanitize injected scripts', () => {
  assert.equal(escapeHtml('<script>"x"</script>'), '&lt;script&gt;&quot;x&quot;&lt;/script&gt;');
  const html = generateStandalonePortfolioHtml({
    stats: {
      ...DEFAULT_STATS,
      instagramFollowers: '<img src=x onerror=alert(1)>',
    },
    videos: DEFAULT_VIDEOS,
    portraitDataUrl: null,
  });
  assert.ok(html.includes('<!doctype html>'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!html.includes('<img src=x onerror=alert(1)>'));
  assert.ok(html.includes('https://www.instagram.com/ni.yati5443/'));
  assert.ok(html.includes('https://www.facebook.com/share/19zUG9ojbn/'));
  assert.ok(html.includes('binoti27@gmail.com'));
});
