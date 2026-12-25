export type VideoCategory =
  | 'All'
  | 'Instagram Reels'
  | 'Facebook Vlogs'
  | 'Daily Life'
  | 'Lifestyle';

export type VideoPlatform = 'Instagram' | 'Facebook';

export interface CreatorStats {
  instagramFollowers: string;
  facebookFollowers: string;
  reportedVideoViews: string;
}

export interface VideoEntry {
  id: string;
  title: string;
  description: string;
  category: Exclude<VideoCategory, 'All'>;
  platform: VideoPlatform;
  thumbnail: string;
  videoUrl: string;
  isPlaceholder: boolean;
  durationLabel: string;
}

export interface CollaborationService {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey:
    | 'reel'
    | 'video'
    | 'megaphone'
    | 'package'
    | 'sparkles'
    | 'camera'
    | 'store'
    | 'handshake';
}

export const CREATOR_PROFILE = {
  name: 'Binoti',
  handle: '@ni.yati5443',
  location: 'Bhiwadi, Rajasthan, India',
  profileImageUrl:
    '/assets/aistudio/02d78d74-aa3a-43c0-971a-b018ada0ea77_747d35f9.webp',
  languages: ['Hindi', 'Bengali'],
  tagline: 'Real Moments. Authentic Stories. Beautiful Memories.',
  introLabel: 'Lifestyle · Daily Vlogs · Content Creator',
  heroBio:
    'Welcome to my little world! I love capturing everyday moments, sharing experiences and creating relatable videos that connect people through stories. Join me as I share my lifestyle, little adventures and daily memories in Hindi and Bengali.',
  instagramUrl: 'https://www.instagram.com/ni.yati5443/',
  facebookUrl: 'https://www.facebook.com/share/19zUG9ojbn/',
  whatsappDisplay: '+91 9251153276',
  whatsappNumber: '919251153276',
  whatsappPrefill:
    'Hello Binoti, I came across your creator portfolio and would like to discuss a brand collaboration.',
  email: 'binoti27@gmail.com',
  emailSubject: 'Brand Collaboration Enquiry – Binoti',
  storyParagraphs: [
    "Hello! I'm Binoti, a lifestyle and daily vlog creator from Bhiwadi, Rajasthan. I enjoy capturing everyday experiences and turning simple moments into memories through videos. My content is a reflection of everyday life, creativity and the little experiences that make each day special.",
    'I create content in Hindi and Bengali and enjoy connecting with people through relatable stories, short videos and daily vlogs.',
    'Thank you for being a part of my journey!',
  ],
  interestTags: [
    'Lifestyle',
    'Daily Vlogging',
    'Short Videos',
    'Hindi Content',
    'Bengali Content',
    'Everyday Experiences',
  ],
  whyCollaborate: [
    'Authentic lifestyle storytelling',
    'Hindi and Bengali communication',
    'Relatable short-form video creation',
    'Presence across Instagram and Facebook',
    'Opportunities for local business visibility',
    'Flexible collaboration discussions',
  ],
} as const;

export const DEFAULT_STATS: CreatorStats = {
  instagramFollowers: '350+',
  facebookFollowers: '1,400+',
  reportedVideoViews: '4,000+',
};

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Instagram Reels',
  'Facebook Vlogs',
  'Daily Life',
  'Lifestyle',
];

/**
 * Featured Instagram Reels for Binoti (@ni.yati5443).
 */
export const DEFAULT_VIDEOS: VideoEntry[] = [
  {
    id: 'reel-df9u3m4yt7f',
    title: 'Latest Instagram Reel',
    description:
      'Watch this featured short-form reel directly on Instagram (@ni.yati5443).',
    category: 'Instagram Reels',
    platform: 'Instagram',
    thumbnail: '/src/assets/images/sakura_vlog_morning_1798177040175.jpg',
    videoUrl:
      'https://www.instagram.com/reel/Df9u3m4yt7f/?jplx=MW82anNleGIxbTgycg==',
    isPlaceholder: false,
    durationLabel: 'Watch on Instagram',
  },
  {
    id: 'reel-dfzzzohyjts',
    title: 'Featured Reel Moment',
    description:
      'Everyday storytelling and relatable moments shared with Binoti’s Instagram community.',
    category: 'Instagram Reels',
    platform: 'Instagram',
    thumbnail: '/src/assets/images/sakura_reel_desk_1798177041308.jpg',
    videoUrl: 'https://www.instagram.com/reel/DfzZzOHyJTS/?hvrq=d2Vva24wMzFmbW1i',
    isPlaceholder: false,
    durationLabel: 'Watch on Instagram',
  },
  {
    id: 'reel-dfq5wshykpr',
    title: 'Everyday Moments Reel',
    description:
      'A glimpse into simple daily routines and authentic experiences captured on mobile.',
    category: 'Daily Life',
    platform: 'Instagram',
    thumbnail: '/src/assets/images/sakura_outing_tea_1798177042003.jpg',
    videoUrl:
      'https://www.instagram.com/reel/Dfq5wSHyKpr/?bqrl=MXBwMnR2ajhvZXBnaQ==',
    isPlaceholder: false,
    durationLabel: 'Watch on Instagram',
  },
  {
    id: 'reel-dfn0lp1scab',
    title: 'Lifestyle Story Reel',
    description:
      'Warm lifestyle storytelling and relatable everyday inspiration in short-form video.',
    category: 'Lifestyle',
    platform: 'Instagram',
    thumbnail: '/src/assets/images/sakura_lifestyle_flatlay_1798177041457.jpg',
    videoUrl: 'https://www.instagram.com/reel/Dfn0Lp1SCAB/?hvrq=emJwOGZyemZ5eGJ4',
    isPlaceholder: false,
    durationLabel: 'Watch on Instagram',
  },
  {
    id: 'reel-ddxgirxsg5l',
    title: 'Creative Moments Reel',
    description:
      'Short-form visual storytelling and little memories shared on @ni.yati5443.',
    category: 'Lifestyle',
    platform: 'Instagram',
    thumbnail: '/src/assets/images/sakura_reel_evening_1798178856990.jpg',
    videoUrl:
      'https://www.instagram.com/reel/DdXgIrXSg5l/?lqvp=c3dueHk2YTN0cnF1',
    isPlaceholder: false,
    durationLabel: 'Watch on Instagram',
  },
];

export const COLLABORATION_SERVICES: CollaborationService[] = [
  {
    id: 'sponsored-reels',
    number: '01',
    title: 'Sponsored Instagram Reels',
    description:
      'Short vertical storytelling reels crafted for @ni.yati5443 in natural Hindi or Bengali voiceover.',
    iconKey: 'reel',
  },
  {
    id: 'facebook-promos',
    number: '02',
    title: 'Facebook Video Promotions',
    description:
      'Relatable video features shared with Binoti’s Facebook community of 1,400+ followers.',
    iconKey: 'video',
  },
  {
    id: 'paid-promotions',
    number: '03',
    title: 'Paid Brand Promotions',
    description:
      'Dedicated mentions and genuine integrations introducing your brand through everyday moments.',
    iconKey: 'megaphone',
  },
  {
    id: 'product-showcases',
    number: '04',
    title: 'Product Showcases',
    description:
      'Warm unboxing clips and hands-on product highlights tailored to home, fashion, or daily essentials.',
    iconKey: 'package',
  },
  {
    id: 'lifestyle-features',
    number: '05',
    title: 'Lifestyle Product Features',
    description:
      'Subtle placement of your product inside daily routine vlogs and authentic personal experiences.',
    iconKey: 'sparkles',
  },
  {
    id: 'ugc-videos',
    number: '06',
    title: 'Short-Form UGC Videos',
    description:
      'Original user-generated style clips recorded for brands to repurpose across their own channels.',
    iconKey: 'camera',
  },
  {
    id: 'local-business',
    number: '07',
    title: 'Local Business Promotions',
    description:
      'Store visits, café features, and neighborhood launches spotlighting businesses in Bhiwadi and nearby.',
    iconKey: 'store',
  },
  {
    id: 'brand-partnerships',
    number: '08',
    title: 'Brand Partnerships',
    description:
      'Ongoing seasonal or campaign collaborations built around consistent, approachable storytelling.',
    iconKey: 'handshake',
  },
];

export const STORAGE_KEYS = {
  stats: 'binoti_portfolio_stats_v1',
  videos: 'binoti_portfolio_videos_v2',
  portrait: 'binoti_portfolio_portrait_v1',
  petalsEnabled: 'binoti_portfolio_petals_v1',
} as const;
