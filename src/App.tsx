import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import type { Session } from '@supabase/supabase-js';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import QuotePage from './pages/QuotePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

type Page = 'home' | 'quote' | 'admin-login' | 'admin-dashboard';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const root = document.getElementById('root');
    if (root) {
      requestAnimationFrame(() => root.classList.add('loaded'));
    }

    // Restore session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) setPage('admin-dashboard');
    });

    // Keep session in sync
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session && (page === 'admin-dashboard' || page === 'admin-login')) {
        setPage('home');
      }
    });

    return () => subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAdminLoginSuccess = () => {
    setPage('admin-dashboard');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAdminLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Admin pages — no navbar/footer
  if (page === 'admin-login') {
    return <AdminLoginPage onSuccess={handleAdminLoginSuccess} onBack={() => navigate('home')} />;
  }
  if (page === 'admin-dashboard' && session) {
    return <AdminDashboardPage onLogout={handleAdminLogout} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onNavigate={navigate} currentPage={page as 'home' | 'quote'} />
      <main>
        {page === 'home' ? (
          <HomePage onQuote={() => navigate('quote')} />
        ) : (
          <QuotePage onNavigate={navigate} />
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
