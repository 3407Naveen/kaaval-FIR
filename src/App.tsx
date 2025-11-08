import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { FileFIR } from './pages/FileFIR';
import { TrackCase } from './pages/TrackCase';
import { Statistics } from './pages/Statistics';
import { Help } from './pages/Help';
import { PoliceDashboard } from './pages/PoliceDashboard';
import { CourtPanel } from './pages/CourtPanel';

type Language = 'en' | 'ta';
type Page = 'home' | 'login' | 'register' | 'file-fir' | 'track' | 'statistics' | 'help' | 'police-dashboard' | 'court-panel';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    if (!loading && !user && (currentPage === 'file-fir' || currentPage === 'police-dashboard' || currentPage === 'court-panel')) {
      setCurrentPage('login');
    }
  }, [user, loading, currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ta' : 'en');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin w-16 h-16 border-4 border-[#F7A600] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          language={language}
          onLanguageToggle={toggleLanguage}
        />
      )}

      <main className="flex-grow">
        {currentPage === 'home' && <Home onNavigate={handleNavigate} language={language} />}
        {currentPage === 'login' && <Login onNavigate={handleNavigate} language={language} />}
        {currentPage === 'register' && <Register onNavigate={handleNavigate} language={language} />}
        {currentPage === 'file-fir' && <FileFIR onNavigate={handleNavigate} language={language} />}
        {currentPage === 'track' && <TrackCase language={language} />}
        {currentPage === 'statistics' && <Statistics language={language} />}
        {currentPage === 'help' && <Help language={language} />}
        {currentPage === 'police-dashboard' && <PoliceDashboard onNavigate={handleNavigate} language={language} />}
        {currentPage === 'court-panel' && <CourtPanel language={language} />}
      </main>

      {currentPage !== 'login' && currentPage !== 'register' && (
        <Footer language={language} />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
