// ── Mock Data for CastoGram ──

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
  verified: boolean;
  isFollowing?: boolean;
  plan?: 'free' | 'creator' | 'pro' | 'studio';
}

export interface Post {
  id: string;
  user: User;
  type: 'photo' | 'video' | 'reel' | 'carousel';
  media: string[];
  caption: string;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  liked: boolean;
  saved: boolean;
  timestamp: string;
  hashtags: string[];
  location?: string;
  filter?: string;
  duration?: number;
}

export interface Story {
  id: string;
  user: User;
  media: string;
  type: 'photo' | 'video';
  seen: boolean;
  timestamp: string;
}

export interface Message {
  id: string;
  user: User;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  likes: number;
  timestamp: string;
  replies?: Comment[];
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'tag';
  user: User;
  text: string;
  postThumb?: string;
  timestamp: string;
  read: boolean;
}

// ── Avatars using ui-avatars / picsum ──
const makeAvatar = (seed: string) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1f4d9&radius=50`;

const makePhoto = (id: number, w = 600, h = 600) =>
  `https://picsum.photos/seed/${id}/${w}/${h}`;

// ── Users ──
export const MOCK_USERS: User[] = [
  { id: 'u1', username: 'aurora_lens', displayName: 'Aurora Lens', avatar: makeAvatar('aurora'), bio: '📸 Visual storyteller | Travel & Lifestyle', followers: 128400, following: 892, posts: 341, verified: true, plan: 'pro' },
  { id: 'u2', username: 'neon_vibes', displayName: 'Neon Vibes', avatar: makeAvatar('neon'), bio: '🎨 Digital artist & content creator', followers: 89200, following: 1204, posts: 215, verified: true, plan: 'creator' },
  { id: 'u3', username: 'kai_captures', displayName: 'Kai Captures', avatar: makeAvatar('kai'), bio: '🌊 Ocean | Adventure | Film', followers: 45600, following: 523, posts: 128, verified: false, plan: 'free' },
  { id: 'u4', username: 'priya_creates', displayName: 'Priya Creates', avatar: makeAvatar('priya'), bio: '✨ Fashion & Beauty | Collab: priya@casto.io', followers: 231000, following: 678, posts: 567, verified: true, plan: 'studio' },
  { id: 'u5', username: 'urban_shots', displayName: 'Urban Shots', avatar: makeAvatar('urban'), bio: '🏙️ City streets & architecture', followers: 67300, following: 1102, posts: 289, verified: false, plan: 'creator' },
  { id: 'u6', username: 'luna_mood', displayName: 'Luna Mood', avatar: makeAvatar('luna'), bio: '🌙 Aesthetic | Minimalist | Art', followers: 156000, following: 401, posts: 432, verified: true, plan: 'pro' },
  { id: 'u7', username: 'me', displayName: 'You', avatar: makeAvatar('myself'), bio: '🚀 Just vibing on CastoGram', followers: 1240, following: 384, posts: 47, verified: false, plan: 'free' },
];

export const CURRENT_USER = MOCK_USERS[6];

// ── Stories ──
export const MOCK_STORIES: Story[] = [
  { id: 's1', user: MOCK_USERS[0], media: makePhoto(10, 400, 700), type: 'photo', seen: false, timestamp: '2m ago' },
  { id: 's2', user: MOCK_USERS[1], media: makePhoto(20, 400, 700), type: 'photo', seen: false, timestamp: '15m ago' },
  { id: 's3', user: MOCK_USERS[2], media: makePhoto(30, 400, 700), type: 'photo', seen: true, timestamp: '1h ago' },
  { id: 's4', user: MOCK_USERS[3], media: makePhoto(40, 400, 700), type: 'photo', seen: false, timestamp: '2h ago' },
  { id: 's5', user: MOCK_USERS[4], media: makePhoto(50, 400, 700), type: 'photo', seen: true, timestamp: '3h ago' },
  { id: 's6', user: MOCK_USERS[5], media: makePhoto(60, 400, 700), type: 'photo', seen: false, timestamp: '4h ago' },
];

// ── Posts ──
export const MOCK_POSTS: Post[] = [
  {
    id: 'p1', user: MOCK_USERS[0], type: 'photo',
    media: [makePhoto(101), makePhoto(102), makePhoto(103)],
    caption: 'Golden hour never disappoints 🌅✨ Shot this during my trip to the highlands. #travel #photography #golden',
    likes: 12847, comments: 284, shares: 94, saves: 341, liked: false, saved: false,
    timestamp: '2h ago', hashtags: ['travel', 'photography', 'golden'], location: 'Scottish Highlands, UK', filter: 'Cinematic',
  },
  {
    id: 'p2', user: MOCK_USERS[1], type: 'photo',
    media: [makePhoto(201)],
    caption: 'New digital art drop 🎨 This piece took 6 hours but worth every second. What do you think? #digitalart #neon #vibes',
    likes: 8923, comments: 156, shares: 67, saves: 892, liked: true, saved: true,
    timestamp: '5h ago', hashtags: ['digitalart', 'neon', 'vibes'], filter: 'Neon',
  },
  {
    id: 'p3', user: MOCK_USERS[3], type: 'carousel',
    media: [makePhoto(301), makePhoto(302), makePhoto(303), makePhoto(304)],
    caption: 'Spring collection is here 🌸 Swipe to see the full look! Collab with @aurora_lens 💫 #fashion #spring #ootd',
    likes: 34120, comments: 891, shares: 234, saves: 1204, liked: false, saved: false,
    timestamp: '8h ago', hashtags: ['fashion', 'spring', 'ootd'], location: 'Milan, Italy', filter: 'Lark',
  },
  {
    id: 'p4', user: MOCK_USERS[2], type: 'photo',
    media: [makePhoto(401)],
    caption: 'The ocean has my heart 🌊 6am, just me and the waves. #surfing #oceanlife #adventure',
    likes: 6234, comments: 98, shares: 45, saves: 287, liked: true, saved: false,
    timestamp: '12h ago', hashtags: ['surfing', 'oceanlife', 'adventure'], location: 'Bali, Indonesia', filter: 'Clarendon',
  },
  {
    id: 'p5', user: MOCK_USERS[4], type: 'photo',
    media: [makePhoto(501), makePhoto(502)],
    caption: 'Cities have their own kind of magic at night ✨🏙️ #urbanphotography #nightlife #cityscape',
    likes: 9871, comments: 167, shares: 78, saves: 445, liked: false, saved: true,
    timestamp: '1d ago', hashtags: ['urbanphotography', 'nightlife', 'cityscape'], location: 'Tokyo, Japan',
  },
  {
    id: 'p6', user: MOCK_USERS[5], type: 'photo',
    media: [makePhoto(601)],
    caption: 'Minimal mood 🌙 Less is more, always. #aesthetic #minimal #artphotography',
    likes: 21340, comments: 412, shares: 156, saves: 2341, liked: false, saved: false,
    timestamp: '1d ago', hashtags: ['aesthetic', 'minimal', 'artphotography'], filter: 'Holographic',
  },
];

// ── Reels ──
export const MOCK_REELS = [
  { id: 'r1', user: MOCK_USERS[0], thumb: makePhoto(701, 400, 700), likes: 84200, comments: 1203, caption: 'POV: Perfect sunset 🌅 #reels #travel', duration: 30 },
  { id: 'r2', user: MOCK_USERS[1], thumb: makePhoto(702, 400, 700), likes: 62100, comments: 891, caption: 'Art in timelapse ✨ #digitalart #timelapase', duration: 45 },
  { id: 'r3', user: MOCK_USERS[3], thumb: makePhoto(703, 400, 700), likes: 128400, comments: 3421, caption: 'GRWM Spring 🌸 #fashion #getreadywithme', duration: 60 },
  { id: 'r4', user: MOCK_USERS[2], thumb: makePhoto(704, 400, 700), likes: 45600, comments: 987, caption: 'Morning surf session 🏄 #surf #ocean', duration: 25 },
  { id: 'r5', user: MOCK_USERS[4], thumb: makePhoto(705, 400, 700), likes: 38900, comments: 654, caption: 'City never sleeps 🌃 #tokyo #nightlife', duration: 40 },
  { id: 'r6', user: MOCK_USERS[5], thumb: makePhoto(706, 400, 700), likes: 93200, comments: 2108, caption: 'Aesthetic room tour 🌙 #aesthetic #room', duration: 55 },
];

// ── Explore Grid ──
export const EXPLORE_POSTS = Array.from({ length: 24 }, (_, i) => ({
  id: `e${i}`, media: makePhoto(800 + i, 400, 400),
  likes: Math.floor(Math.random() * 50000 + 1000),
  type: i % 4 === 0 ? 'video' : 'photo',
  tall: i % 5 === 0,
}));

// ── Messages ──
export const MOCK_MESSAGES: Message[] = [
  { id: 'm1', user: MOCK_USERS[0], lastMessage: '😍 That shot is incredible!', timestamp: '2m ago', unread: 3, online: true },
  { id: 'm2', user: MOCK_USERS[1], lastMessage: 'Can we collab next week?', timestamp: '1h ago', unread: 1, online: true },
  { id: 'm3', user: MOCK_USERS[3], lastMessage: 'Sent you the final edits', timestamp: '3h ago', unread: 0, online: false },
  { id: 'm4', user: MOCK_USERS[2], lastMessage: 'The waves were epic today', timestamp: '5h ago', unread: 0, online: false },
  { id: 'm5', user: MOCK_USERS[4], lastMessage: 'Tokyo next month? 🗼', timestamp: '1d ago', unread: 0, online: true },
];

// ── Notifications ──
export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'like', user: MOCK_USERS[0], text: 'liked your photo', postThumb: makePhoto(101, 100, 100), timestamp: '2m ago', read: false },
  { id: 'n2', type: 'follow', user: MOCK_USERS[1], text: 'started following you', timestamp: '15m ago', read: false },
  { id: 'n3', type: 'comment', user: MOCK_USERS[3], text: 'commented: "Absolutely stunning! 😍"', postThumb: makePhoto(201, 100, 100), timestamp: '1h ago', read: false },
  { id: 'n4', type: 'mention', user: MOCK_USERS[2], text: 'mentioned you in a comment', postThumb: makePhoto(401, 100, 100), timestamp: '3h ago', read: true },
  { id: 'n5', type: 'like', user: MOCK_USERS[5], text: 'liked your reel', postThumb: makePhoto(702, 100, 100), timestamp: '5h ago', read: true },
  { id: 'n6', type: 'tag', user: MOCK_USERS[4], text: 'tagged you in a photo', postThumb: makePhoto(501, 100, 100), timestamp: '1d ago', read: true },
];

// ── Comments ──
export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', user: MOCK_USERS[0], text: 'Absolutely stunning! 😍', likes: 234, timestamp: '1h ago' },
  { id: 'c2', user: MOCK_USERS[1], text: 'The colors are incredible 🎨✨', likes: 89, timestamp: '2h ago', replies: [
    { id: 'c2r1', user: MOCK_USERS[3], text: 'Totally agree! @neon_vibes', likes: 12, timestamp: '1h ago' },
  ]},
  { id: 'c3', user: MOCK_USERS[2], text: 'Goals 🌊', likes: 45, timestamp: '3h ago' },
  { id: 'c4', user: MOCK_USERS[4], text: 'What filter did you use? 👀', likes: 67, timestamp: '4h ago' },
  { id: 'c5', user: MOCK_USERS[5], text: 'This is art 🌙', likes: 112, timestamp: '5h ago' },
];

export const FILTERS = [
  { name: 'Original', class: '' },
  { name: 'Clarendon', class: 'filter-clarendon' },
  { name: 'Gingham', class: 'filter-gingham' },
  { name: 'Juno', class: 'filter-juno' },
  { name: 'Lark', class: 'filter-lark' },
  { name: 'Neon', class: 'filter-neon' },
  { name: 'Holographic', class: 'filter-holo' },
  { name: 'Cinematic', class: 'filter-cinema' },
  { name: 'Vaporwave', class: 'filter-vapor' },
  { name: 'Vintage', class: 'filter-vintage' },
  { name: 'Chrome', class: 'filter-chrome' },
  { name: 'Fade', class: 'filter-fade' },
];

export const PLAN_FEATURES = {
  free: { label: 'Free', price: '$0', color: '#6b7280', features: ['1080p export', 'Basic filters (12)', 'Standard feed', 'DMs (10/day)', 'Watermark on exports', '6 months full access'] },
  creator: { label: 'Creator', price: '$4.99/mo', color: '#a855f7', features: ['2K export', '50+ filters', 'No watermark', 'Unlimited DMs', 'Advanced editing tools', 'Analytics dashboard'] },
  pro: { label: 'Pro', price: '$9.99/mo', color: '#3b82f6', features: ['4K export', '70+ filters', 'AI recommendations', 'Priority support', 'Collab features', 'Scheduled posts', 'Music library'] },
  studio: { label: 'Studio', price: '$19.99/mo', color: '#f59e0b', features: ['4K export', 'All filters + exclusives', 'Brand kit', 'Team workspace', 'API access', 'Dedicated account manager', 'Custom analytics'] },
};
