import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  language: 'en' | 'ta';
  onLanguageToggle: () => void;
}

export function Header({ currentPage, onNavigate, language, onLanguageToggle }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();

  const navLinks = user
    ? [
        { id: 'home', label: { en: 'Home', ta: 'முகப்பு' } },
        { id: 'file-fir', label: { en: 'File FIR', ta: 'FIR பதிவு' } },
        { id: 'track', label: { en: 'Track Case', ta: 'வழக்கு கண்காணிப்பு' } },
        { id: 'statistics', label: { en: 'Statistics', ta: 'புள்ளிவிவரம்' } },
        { id: 'help', label: { en: 'Help', ta: 'உதவி' } },
        ...(profile?.role === 'police' ? [{ id: 'police-dashboard', label: { en: 'Dashboard', ta: 'டாஷ்போர்டு' } }] : []),
        ...(profile?.role === 'court' ? [{ id: 'court-panel', label: { en: 'Court Panel', ta: 'நீதிமன்றம்' } }] : []),
      ]
    : [
        { id: 'home', label: { en: 'Home', ta: 'முகப்பு' } },
        { id: 'statistics', label: { en: 'Statistics', ta: 'புள்ளிவிவரம்' } },
        { id: 'help', label: { en: 'Help', ta: 'உதவி' } },
      ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-[#002B5B] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onNavigate('home')}
            >
              <Shield className="w-8 h-8 text-[#F7A600]" />
              <div>
                <h1 className="text-white font-bold text-xl">
                  {language === 'en' ? 'Kaaval FIR' : 'காவல் FIR'}
                </h1>
                <p className="text-[#F7A600] text-xs">
                  {language === 'en' ? 'Digital Justice Platform' : 'டிஜிட்டல் நீதி தளம்'}
                </p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`text-sm font-medium transition-all ${
                    currentPage === link.id
                      ? 'text-[#F7A600] border-b-2 border-[#F7A600]'
                      : 'text-white hover:text-[#F7A600]'
                  } py-1`}
                >
                  {link.label[language]}
                </button>
              ))}

              <button
                onClick={onLanguageToggle}
                className="px-3 py-1 rounded bg-[#F7A600] text-[#002B5B] font-medium text-sm hover:bg-[#ffb820] transition-colors"
              >
                {language === 'en' ? 'தமிழ்' : 'English'}
              </button>

              {user ? (
                <button
                  onClick={signOut}
                  className="px-4 py-1.5 rounded bg-[#7A1414] text-white font-medium text-sm hover:bg-[#9a1a1a] transition-colors"
                >
                  {language === 'en' ? 'Sign Out' : 'வெளியேறு'}
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('login')}
                  className="px-4 py-1.5 rounded bg-[#F7A600] text-[#002B5B] font-medium text-sm hover:bg-[#ffb820] transition-colors"
                >
                  {language === 'en' ? 'Sign In' : 'உள்நுழை'}
                </button>
              )}
            </nav>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <div className="h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"></div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#002B5B] border-t border-[#F7A600]/20">
          <nav className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2 rounded transition-colors ${
                  currentPage === link.id
                    ? 'bg-[#F7A600] text-[#002B5B] font-medium'
                    : 'text-white hover:bg-[#003d7a]'
                }`}
              >
                {link.label[language]}
              </button>
            ))}
            <button
              onClick={onLanguageToggle}
              className="mt-2 px-4 py-2 rounded bg-[#F7A600] text-[#002B5B] font-medium hover:bg-[#ffb820] transition-colors"
            >
              {language === 'en' ? 'தமிழ்' : 'English'}
            </button>
            {user ? (
              <button
                onClick={signOut}
                className="px-4 py-2 rounded bg-[#7A1414] text-white font-medium hover:bg-[#9a1a1a] transition-colors"
              >
                {language === 'en' ? 'Sign Out' : 'வெளியேறு'}
              </button>
            ) : (
              <button
                onClick={() => {
                  onNavigate('login');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2 rounded bg-[#F7A600] text-[#002B5B] font-medium hover:bg-[#ffb820] transition-colors"
              >
                {language === 'en' ? 'Sign In' : 'உள்நுழை'}
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
