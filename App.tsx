import { useState, useCallback } from 'react';
import type { TabType } from './types';
import SplashScreen from './screens/SplashScreen';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import DiscoverScreen from './screens/DiscoverScreen';
import CreateScreen from './screens/CreateScreen';
import MessagesScreen from './screens/MessagesScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import BottomNav from './components/BottomNav';
import { chats } from './data';

type AppScreen = 'splash' | 'auth' | 'main';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [showCreate, setShowCreate] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeChat, setActiveChat] = useState<string | null>(null);

  const totalUnread = chats.reduce((sum, c) => sum + c.unread, 0);

  const handleSplashComplete = useCallback(() => {
    setScreen('auth');
  }, []);

  const handleLogin = useCallback(() => {
    setScreen('main');
  }, []);

  const handleTabChange = useCallback(
    (tab: TabType) => {
      if (tab === 'create') {
        setShowCreate(true);
        return;
      }
      setActiveTab(tab);
    },
    []
  );

  const handleChatClick = useCallback((chatId: string) => {
    setActiveChat(chatId);
  }, []);

  const handleUserClick = useCallback((_userId: string) => {
    setActiveTab('profile');
  }, []);

  if (screen === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (screen === 'auth') {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onNotifications={() => setShowNotifications(true)}
            onUserClick={handleUserClick}
          />
        );
      case 'discover':
        return <DiscoverScreen onUserClick={handleUserClick} />;
      case 'messages':
        return <MessagesScreen onChatClick={handleChatClick} />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return (
          <HomeScreen
            onNotifications={() => setShowNotifications(true)}
            onUserClick={handleUserClick}
          />
        );
    }
  };

  return (
    <div className="h-screen w-full bg-[#0A0A0F] flex justify-center" dir="rtl">
      <div className="w-full max-w-lg h-full relative flex flex-col overflow-hidden">
        {renderTab()}

        <BottomNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          unreadMessages={totalUnread}
        />

        {showCreate && <CreateScreen onClose={() => setShowCreate(false)} />}

        {showNotifications && (
          <NotificationsScreen onBack={() => setShowNotifications(false)} />
        )}

        {activeChat && (
          <ChatScreen
            chatId={activeChat}
            onBack={() => setActiveChat(null)}
          />
        )}
      </div>
    </div>
  );
}
