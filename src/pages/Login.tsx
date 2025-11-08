import { useState } from 'react';
import { Shield, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface LoginProps {
  onNavigate: (page: string) => void;
  language: 'en' | 'ta';
}

export function Login({ onNavigate, language }: LoginProps) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const content = {
    en: {
      title: 'Sign In to Kaaval FIR',
      subtitle: 'Access your digital justice account',
      email: 'Email Address',
      password: 'Password',
      signIn: 'Sign In',
      noAccount: "Don't have an account?",
      register: 'Register here',
      signingIn: 'Signing in...',
    },
    ta: {
      title: 'காவல் FIR இல் உள்நுழைக',
      subtitle: 'உங்கள் டிஜிட்டல் நீதி கணக்கை அணுகவும்',
      email: 'மின்னஞ்சல் முகவரி',
      password: 'கடவுச்சொல்',
      signIn: 'உள்நுழை',
      noAccount: 'கணக்கு இல்லையா?',
      register: 'இங்கே பதிவு செய்யுங்கள்',
      signingIn: 'உள்நுழைகிறது...',
    },
  };

  const t = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
      onNavigate('home');
    } catch (err) {
      setError(language === 'en' ? 'Invalid email or password' : 'தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002B5B] via-[#003d7a] to-[#7A1414] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Shield className="w-16 h-16 text-[#F7A600] mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-[#002B5B] mb-2">{t.title}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center gap-2 text-red-700">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.email}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600] focus:border-transparent outline-none transition-all"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.password}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600] focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F7A600] text-[#002B5B] py-3 rounded-lg font-semibold hover:bg-[#ffb820] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? t.signingIn : t.signIn}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            {t.noAccount}{' '}
            <button
              onClick={() => onNavigate('register')}
              className="text-[#002B5B] font-semibold hover:text-[#F7A600] transition-colors"
            >
              {t.register}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
