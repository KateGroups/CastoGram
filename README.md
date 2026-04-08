# CastoGram 🚀

> **Next-generation glassmorphism social media platform** — built with React 19, TypeScript, Vite, and Framer Motion.

---

## 📱 Project Overview

CastoGram is a feature-rich social media MVP with an Instagram-inspired UI, stunning glassmorphism dark theme, and a freemium subscription model.

### Phase 1 — Foundation (✅ Complete)

| Area | Status |
|---|---|
| Glassmorphism design system | ✅ |
| UI component library (GlassButton, GlassCard, GlassInput, GlassModal, GlassTabBar, GradientText, Avatar, Skeleton) | ✅ |
| Splash screen with animations | ✅ |
| Onboarding & Auth flows (Login / Register) | ✅ |
| Home feed with stories | ✅ |
| Explore / search screen | ✅ |
| Reels screen (TikTok-style) | ✅ |
| Messages / DMs | ✅ |
| Notifications | ✅ |
| Profile screen | ✅ |
| Plans / Pricing screen | ✅ |
| Settings screen | ✅ |
| Camera / Create screen | ✅ |
| Photo editor with filters & adjustments | ✅ |
| Responsive sidebar (desktop) + bottom nav (mobile) | ✅ |
| Global overlays: StoryViewer, CommentsSheet, ShareSheet | ✅ |
| Mock data layer (users, posts, reels, DMs, notifications) | ✅ |
| Zustand state management | ✅ |
| Zero TypeScript build errors | ✅ |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Animations | Framer Motion 12 |
| Icons | Lucide React |
| State | Zustand 5 |
| Routing | React Router DOM 7 |
| Query | TanStack React Query 5 |
| Toast | React Hot Toast |
| Fonts | Inter + Outfit (Google Fonts) |

---

## 📁 Folder Structure

```
castogram/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Design system primitives
│   │   │   ├── Avatar.tsx
│   │   │   ├── GlassButton.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   ├── GlassInput.tsx
│   │   │   ├── GlassModal.tsx
│   │   │   ├── GlassTabBar.tsx
│   │   │   ├── GradientText.tsx
│   │   │   ├── SkeletonLoader.tsx
│   │   │   └── index.ts
│   │   ├── BottomNav.tsx    # Mobile bottom navigation
│   │   ├── CommentsSheet.tsx
│   │   ├── PostCard.tsx
│   │   ├── ShareSheet.tsx
│   │   ├── Sidebar.tsx      # Desktop sidebar
│   │   └── StoryViewer.tsx
│   ├── data/
│   │   └── mockData.ts      # All mock data & types
│   ├── screens/             # Full-page screen components
│   │   ├── CreateScreen.tsx
│   │   ├── EditorScreen.tsx
│   │   ├── ExploreScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── MessagesScreen.tsx
│   │   ├── NotificationsScreen.tsx
│   │   ├── OnboardingScreen.tsx
│   │   ├── PlansScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── ReelsScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── SplashScreen.tsx
│   ├── store/
│   │   └── useAppStore.ts   # Zustand global state
│   ├── theme/
│   │   ├── glassmorphism.ts # Design tokens
│   │   └── index.ts
│   ├── App.tsx              # Root app & routing logic
│   ├── index.css            # Global styles & design system
│   └── main.tsx             # App entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type check
npx tsc --noEmit

# Production build
npm run build
```

---

## 🎨 Design System

The glassmorphism theme is defined in `src/theme/glassmorphism.ts` with full design tokens:

- **Colors**: brand purple/pink/blue palette
- **Gradients**: brand, cool, warm, neon, gold
- **Glass styles**: bg, border, blur, shadow variants
- **Typography**: Inter (body) + Outfit (display)
- **Spacing, radius, z-index, breakpoints**

---

## 📋 Subscription Plans

| Plan | Price | Key Features |
|---|---|---|
| Free | $0 | 1080p, 12 filters, basic DMs, watermark |
| Creator | $4.99/mo | 2K, 50+ filters, no watermark, analytics |
| Pro | $9.99/mo | 4K, AI recs, collab, scheduled posts |
| Studio | $19.99/mo | Brand kit, team workspace, API access |

---

## 📄 License

Private project — © 2026 CastoGram. All rights reserved.
