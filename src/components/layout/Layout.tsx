import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import TelegramBotModal from '../ui/TelegramBotModal';
import { useApp } from '../../context/AppContext';

export default function Layout() {
  const { pathname } = useLocation();
  const { isTelegramOpen, closeTelegram } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <p className="bg-slate-900 px-4 py-2 text-center text-sm leading-snug text-white">
        Демо-версія. Фонд, цифри й документи вигадані, заявки нікуди не надсилаються.
      </p>
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      <TelegramBotModal isOpen={isTelegramOpen} onClose={closeTelegram} />
    </div>
  );
}
