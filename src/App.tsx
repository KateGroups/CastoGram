import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from './store/useAppStore';
import SplashScreen from './screens/SplashScreen';

// Screens
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import ReelsScreen from './screens/ReelsScreen';
import MessagesScreen from './screens/MessagesScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ProfileScreen from './screens/ProfileScreen';
import PlansScreen from './screens/PlansScreen';
import SettingsScreen from './screens/SettingsScreen';
import EditorScreen from './screens/EditorScreen';
import CreateScreen from './screens/CreateScreen';

// Layout
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';

// Overlays
import StoryViewer from './components/StoryViewer';
import CommentsSheet from './components/CommentsSheet';
import ShareSheet from './components/ShareSheet';

type AuthView = 'onboarding' | 'login' | 'register';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [authView, setAuthView] = useState<AuthView>('onboarding');
  const {
    activeTab, setActiveTab,
    showStoryViewer, showComments, showShareSheet,
  } = useAppStore();

  // ── Splash ──
  if (!splashDone) {
    return <SplashScreen onDone={() => setSplashDone(true)} />;
  }

  // ── Auth Flow ──
  if (!authed) {
    return (
      <AnimatePresence mode="wait">
        {authView === 'onboarding' && (
          <motion.div key="onboarding" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <OnboardingScreen onDone={() => setAuthView('login')} />
          </motion.div>
        )}
        {authView === 'login' && (
          <motion.div key="login" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <LoginScreen
              onLogin={() => setAuthed(true)}
              onGoRegister={() => setAuthView('register')}
            />
          </motion.div>
        )}
        {authView === 'register' && (
          <motion.div key="register" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <RegisterScreen
              onRegister={() => setAuthed(true)}
              onGoLogin={() => setAuthView('login')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // ── Full-screen tabs (no sidebar) ──
  if (activeTab === 'reels') {
    return (
      <>
        <ReelsScreen />
        <BottomNav onTabChange={setActiveTab} />
      </>
    );
  }

  if (activeTab === 'create') {
    return (
      <CreateScreen onClose={() => setActiveTab('home')} />
    );
  }

  if (activeTab === 'editor') {
    return <EditorScreen />;
  }

  // ── Main App Layout ──
  const isMobile = window.innerWidth < 768;

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':         return <HomeScreen />;
      case 'explore':      return <ExploreScreen />;
      case 'messages':     return <MessagesScreen />;
      case 'notifications':return <NotificationsScreen />;
      case 'profile':      return <ProfileScreen />;
      case 'plans':        return <PlansScreen />;
      case 'settings':     return <SettingsScreen />;
      default:             return <HomeScreen />;
    }
  };

  return (
    <div className="app-layout">
      {/* Sidebar — desktop only */}
      {!isMobile && <Sidebar onTabChange={setActiveTab} />}

      {/* Main content */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Nav — mobile only */}
      {isMobile && <BottomNav onTabChange={setActiveTab} />}

      {/* Global Overlays */}
      <AnimatePresence>
        {showStoryViewer && <StoryViewer key="sv" />}
      </AnimatePresence>
      <AnimatePresence>
        {showComments && <CommentsSheet key="cs" />}
      </AnimatePresence>
      <AnimatePresence>
        {showShareSheet && <ShareSheet key="ss" />}
      </AnimatePresence>

      {/* Plans quick-access floating button */}
      {!['plans', 'settings', 'messages'].includes(activeTab) && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('plans')}
          style={{
            position: 'fixed', bottom: isMobile ? 80 : 24, right: 20,
            width: 52, height: 52, borderRadius: '50%', border: 'none',
            background: 'linear-gradient(135deg,#a855f7,#ec4899)',
            color: '#fff', fontSize: 20, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(168,85,247,0.5)',
            zIndex: 150,
          }}
          title="View Plans"
        >⚡</motion.button>
      )}
    </div>
  );
}
