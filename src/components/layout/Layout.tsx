import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import PrivacyPolicyModal from '../ui/PrivacyPolicyModal';
import TelegramBotModal from '../ui/TelegramBotModal';
import { useApp } from '../../context/AppContext';

export default function Layout() {
  const { pathname } = useLocation();
  const { isPrivacyOpen, closePrivacy, isTelegramOpen, closeTelegram } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={closePrivacy} />
      <TelegramBotModal isOpen={isTelegramOpen} onClose={closeTelegram} />
    </div>
  );
}
