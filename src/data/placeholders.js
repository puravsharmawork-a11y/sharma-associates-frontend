// Placeholder imagery (Lorem Picsum) used until real project photos are
// uploaded through the admin dashboard. Each seed keeps the same image
// consistent across reloads. Swap any of these for real Cloudinary URLs.
export const PLACEHOLDER_HERO = 'https://picsum.photos/seed/sharma-hero/1600/1000';
export const PLACEHOLDER_PROJECTS = [
  'https://picsum.photos/seed/sharma-proj-1/900/1100',
  'https://picsum.photos/seed/sharma-proj-2/900/1100',
  'https://picsum.photos/seed/sharma-proj-3/900/1100',
  'https://picsum.photos/seed/sharma-proj-4/900/1100',
  'https://picsum.photos/seed/sharma-proj-5/900/1100',
  'https://picsum.photos/seed/sharma-proj-6/900/1100',
];
export const PLACEHOLDER_ABOUT = 'https://picsum.photos/seed/sharma-about/1200/1400';
export const PLACEHOLDER_TEAM = [
  'https://picsum.photos/seed/sharma-team-1/500/600',
  'https://picsum.photos/seed/sharma-team-2/500/600',
  'https://picsum.photos/seed/sharma-team-3/500/600',
  'https://picsum.photos/seed/sharma-team-4/500/600',
];
export const PLACEHOLDER_AVATAR = (seed) => `https://picsum.photos/seed/${seed}/200/200`;
export const placeholderFor = (seed, w = 900, h = 1100) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
