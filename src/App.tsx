import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import QuotePage from './pages/QuotePage';

type Page = 'home' | 'quote';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    const root = document.getElementById('root');
    if (root) {
      requestAnimationFrame(() => root.classList.add('loaded'));
    }
  }, []);

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar onNavigate={navigate} currentPage={page} />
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
