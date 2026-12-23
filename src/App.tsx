import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import HelpRequestPage from './pages/HelpRequestPage';
import AchievementsPage from './pages/AchievementsPage';
import ReportsPage from './pages/ReportsPage';
import DocumentsPage from './pages/DocumentsPage';
import ContactsPage from './pages/ContactsPage';
import NewsPage from './pages/NewsPage';
import NewsItemPage from './pages/NewsItemPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="help" element={<HelpRequestPage />} />
        <Route path="achievements" element={<AchievementsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="feedback" element={<Navigate to="/contacts" replace />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="news/:id" element={<NewsItemPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
