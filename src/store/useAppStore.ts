import { create } from 'zustand';
import { CURRENT_USER, MOCK_POSTS, MOCK_NOTIFICATIONS } from '../data/mockData';
import type { User, Post } from '../data/mockData';

interface AppState {
  currentUser: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  posts: Post[];
  toggleLike: (postId: string) => void;
  toggleSave: (postId: string) => void;
  storiesViewed: string[];
  viewStory: (storyId: string) => void;
  notifCount: number;
  clearNotifs: () => void;
  dmCount: number;
  planDaysLeft: number;
  showStoryViewer: boolean;
  storyViewerIndex: number;
  openStoryViewer: (index: number) => void;
  closeStoryViewer: () => void;
  showComments: boolean;
  activePostId: string | null;
  openComments: (postId: string) => void;
  closeComments: () => void;
  showShareSheet: boolean;
  openShareSheet: () => void;
  closeShareSheet: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: CURRENT_USER,
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),
  posts: MOCK_POSTS,
  toggleLike: (postId) =>
    set((s) => ({
      posts: s.posts.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      ),
    })),
  toggleSave: (postId) =>
    set((s) => ({
      posts: s.posts.map((p) =>
        p.id === postId ? { ...p, saved: !p.saved } : p
      ),
    })),
  storiesViewed: [],
  viewStory: (storyId) =>
    set((s) => ({ storiesViewed: [...s.storiesViewed, storyId] })),
  notifCount: MOCK_NOTIFICATIONS.filter((n) => !n.read).length,
  clearNotifs: () => set({ notifCount: 0 }),
  dmCount: 4,
  planDaysLeft: 167,
  showStoryViewer: false,
  storyViewerIndex: 0,
  openStoryViewer: (index) => set({ showStoryViewer: true, storyViewerIndex: index }),
  closeStoryViewer: () => set({ showStoryViewer: false }),
  showComments: false,
  activePostId: null,
  openComments: (postId) => set({ showComments: true, activePostId: postId }),
  closeComments: () => set({ showComments: false, activePostId: null }),
  showShareSheet: false,
  openShareSheet: () => set({ showShareSheet: true }),
  closeShareSheet: () => set({ showShareSheet: false }),
  theme: 'dark',
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
}));
