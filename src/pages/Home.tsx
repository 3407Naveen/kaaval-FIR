import { FileText, Search, TrendingUp, Users, ArrowRight, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface HomeProps {
  onNavigate: (page: string) => void;
  language: 'en' | 'ta';
}

export function Home({ onNavigate, language }: HomeProps) {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalFirs: 0,
    activeInvestigations: 0,
    casesInCourt: 0,
    resolvedCases: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const { count: totalFirs } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true });

      const { count: activeInvestigations } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true })
        .eq('stage', 'investigation');

      const { count: casesInCourt } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true })
        .eq('stage', 'court');

      const { count: resolvedCases } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true })
        .eq('stage', 'verdict');

      setStats({
        totalFirs: totalFirs || 0,
        activeInvestigations: activeInvestigations || 0,
        casesInCourt: casesInCourt || 0,
        resolvedCases: resolvedCases || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const content = {
    en: {
      hero: {
        title: 'Kaaval FIR',
        subtitle: 'Digital Policing for Transparent Justice',
        description: 'File FIRs online, track investigations in real-time, and access justice transparently through Tamil Nadu\'s digital policing platform.',
        fileFir: 'File FIR',
        trackCase: 'Track Case',
      },
      workflow: {
        title: 'How It Works',
        subtitle: 'Four simple stages from filing to verdict',
        steps: [
          { title: 'FIR Filing', description: 'Submit your complaint online with evidence', color: 'bg-blue-500' },
          { title: 'Investigation', description: 'Police investigate and update progress', color: 'bg-orange-500' },
          { title: 'Court Proceedings', description: 'Case moves to court for hearings', color: 'bg-yellow-500' },
          { title: 'Verdict Declaration', description: 'Final judgment announced publicly', color: 'bg-green-500' },
        ],
      },
      stats: {
        title: 'Live Statistics',
        totalFirs: 'Total FIRs Filed',
        activeInvestigations: 'Active Investigations',
        casesInCourt: 'Cases in Court',
        resolvedCases: 'Resolved Cases',
      },
      features: {
        title: 'Key Features',
        items: [
          { title: '24/7 Online Filing', description: 'File FIRs anytime, anywhere' },
          { title: 'Real-time Tracking', description: 'Track your case progress live' },
          { title: 'Evidence Upload', description: 'Upload documents and photos securely' },
          { title: 'Transparent Process', description: 'Full visibility into investigations' },
        ],
      },
    },
    ta: {
      hero: {
        title: 'காவல் FIR',
        subtitle: 'வெளிப்படையான நீதிக்காக டிஜிட்டல் காவல்துறை',
        description: 'ஆன்லைனில் FIR பதிவு செய்யுங்கள், விசாரணைகளை நேரடியாக கண்காணியுங்கள், தமிழ்நாட்டின் டிஜிட்டல் காவல் தளத்தின் மூலம் வெளிப்படையாக நீதியை அணுகுங்கள்.',
        fileFir: 'FIR பதிவு',
        trackCase: 'வழக்கு கண்காணிப்பு',
      },
      workflow: {
        title: 'இது எவ்வாறு செயல்படுகிறது',
        subtitle: 'பதிவிலிருந்து தீர்ப்பு வரை நான்கு எளிய நிலைகள்',
        steps: [
          { title: 'FIR பதிவு', description: 'உங்கள் புகாரை ஆதாரத்துடன் சமர்ப்பிக்கவும்', color: 'bg-blue-500' },
          { title: 'விசாரணை', description: 'காவல்துறை விசாரித்து முன்னேற்றத்தை புதுப்பிக்கிறது', color: 'bg-orange-500' },
          { title: 'நீதிமன்ற நடவடிக்கைகள்', description: 'வழக்கு விசாரணைக்கு நீதிமன்றத்திற்கு செல்கிறது', color: 'bg-yellow-500' },
          { title: 'தீர்ப்பு அறிவிப்பு', description: 'இறுதி தீர்ப்பு பகிரங்கமாக அறிவிக்கப்படுகிறது', color: 'bg-green-500' },
        ],
      },
      stats: {
        title: 'நேரடி புள்ளிவிவரங்கள்',
        totalFirs: 'மொத்த FIR பதிவுகள்',
        activeInvestigations: 'செயலில் உள்ள விசாரணைகள்',
        casesInCourt: 'நீதிமன்றத்தில் உள்ள வழக்குகள்',
        resolvedCases: 'தீர்க்கப்பட்ட வழக்குகள்',
      },
      features: {
        title: 'முக்கிய அம்சங்கள்',
        items: [
          { title: '24/7 ஆன்லைன் பதிவு', description: 'எப்போது வேண்டுமானாலும், எங்கிருந்தும் FIR பதிவு செய்யுங்கள்' },
          { title: 'நேரடி கண்காணிப்பு', description: 'உங்கள் வழக்கு முன்னேற்றத்தை நேரடியாக கண்காணியுங்கள்' },
          { title: 'ஆதார பதிவேற்றம்', description: 'ஆவணங்கள் மற்றும் புகைப்படங்களை பாதுகாப்பாக பதிவேற்றவும்' },
          { title: 'வெளிப்படையான செயல்முறை', description: 'விசாரணைகளில் முழு தெரிவுநிலை' },
        ],
      },
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div
        className="relative bg-gradient-to-br from-[#002B5B] via-[#003d7a] to-[#7A1414] text-white py-20 px-4"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 43, 91, 0.95), rgba(122, 20, 20, 0.95)), url("https://images.pexels.com/photos/8111881/pexels-photo-8111881.jpeg?auto=compress&cs=tinysrgb&w=1200")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
            {t.hero.title}
          </h1>
          <p className="text-2xl md:text-3xl text-[#F7A600] mb-6 font-semibold">
            {t.hero.subtitle}
          </p>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            {t.hero.description}
          </p>

          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('file-fir')}
                className="px-8 py-4 bg-[#F7A600] text-[#002B5B] rounded-lg font-semibold text-lg hover:bg-[#ffb820] transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <FileText className="w-5 h-5" />
                {t.hero.fileFir}
              </button>
              <button
                onClick={() => onNavigate('track')}
                className="px-8 py-4 bg-white text-[#002B5B] rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                {t.hero.trackCase}
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              className="px-8 py-4 bg-[#F7A600] text-[#002B5B] rounded-lg font-semibold text-lg hover:bg-[#ffb820] transition-all hover:scale-105 shadow-lg inline-flex items-center gap-2"
            >
              {language === 'en' ? 'Sign In to Get Started' : 'தொடங்க உள்நுழையவும்'}
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002B5B] mb-3">
            {t.workflow.title}
          </h2>
          <p className="text-gray-600 text-lg">{t.workflow.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {t.workflow.steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className={`w-12 h-12 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-xl mb-4`}>
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-[#002B5B] mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
              {index < 3 && (
                <ArrowRight className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              )}
            </div>
          ))}
        </div>

        <div className="bg-[#002B5B] rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            {t.stats.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-colors">
              <FileText className="w-12 h-12 text-[#F7A600] mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">{stats.totalFirs}</div>
              <div className="text-gray-300">{t.stats.totalFirs}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-colors">
              <Search className="w-12 h-12 text-orange-400 mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">{stats.activeInvestigations}</div>
              <div className="text-gray-300">{t.stats.activeInvestigations}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-colors">
              <Users className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">{stats.casesInCourt}</div>
              <div className="text-gray-300">{t.stats.casesInCourt}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-colors">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">{stats.resolvedCases}</div>
              <div className="text-gray-300">{t.stats.resolvedCases}</div>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002B5B] mb-3">
            {t.features.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.features.items.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-[#F7A600] rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-[#002B5B]" />
              </div>
              <h3 className="text-xl font-semibold text-[#002B5B] mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
