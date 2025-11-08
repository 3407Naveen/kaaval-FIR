import { useState } from 'react';
import { Search, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { supabase, FIR, TimelineEvent } from '../lib/supabase';

interface TrackCaseProps {
  language: 'en' | 'ta';
}

export function TrackCase({ language }: TrackCaseProps) {
  const [firNumber, setFirNumber] = useState('');
  const [fir, setFir] = useState<FIR | null>(null);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const content = {
    en: {
      title: 'Track Your Case',
      subtitle: 'Enter your FIR number to track the status',
      firNumber: 'FIR Number',
      search: 'Search',
      searching: 'Searching...',
      notFound: 'FIR not found. Please check the number and try again.',
      status: {
        filed: 'Filed',
        under_investigation: 'Under Investigation',
        in_court: 'In Court',
        closed: 'Closed',
      },
      stage: {
        fir: 'FIR Filing',
        investigation: 'Investigation',
        court: 'Court Proceedings',
        verdict: 'Verdict',
      },
      details: {
        title: 'Case Details',
        type: 'Incident Type',
        date: 'Incident Date',
        location: 'Location',
        district: 'District',
        status: 'Status',
        priority: 'Priority',
      },
      timeline: {
        title: 'Case Timeline',
      },
    },
    ta: {
      title: 'உங்கள் வழக்கைக் கண்காணிக்கவும்',
      subtitle: 'நிலையைக் கண்காணிக்க உங்கள் FIR எண்ணை உள்ளிடவும்',
      firNumber: 'FIR எண்',
      search: 'தேடு',
      searching: 'தேடுகிறது...',
      notFound: 'FIR கிடைக்கவில்லை. எண்ணைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
      status: {
        filed: 'பதிவு செய்யப்பட்டது',
        under_investigation: 'விசாரணையில்',
        in_court: 'நீதிமன்றத்தில்',
        closed: 'மூடப்பட்டது',
      },
      stage: {
        fir: 'FIR பதிவு',
        investigation: 'விசாரணை',
        court: 'நீதிமன்ற நடவடிக்கைகள்',
        verdict: 'தீர்ப்பு',
      },
      details: {
        title: 'வழக்கு விவரங்கள்',
        type: 'சம்பவ வகை',
        date: 'சம்பவம் நடந்த தேதி',
        location: 'இடம்',
        district: 'மாவட்டம்',
        status: 'நிலை',
        priority: 'முன்னுரிமை',
      },
      timeline: {
        title: 'வழக்கு காலவரிசை',
      },
    },
  };

  const t = content[language];

  const stageColors = {
    fir: 'bg-blue-500',
    investigation: 'bg-orange-500',
    court: 'bg-yellow-500',
    verdict: 'bg-green-500',
  };

  const handleSearch = async () => {
    if (!firNumber.trim()) return;

    setLoading(true);
    setError('');
    setFir(null);
    setTimeline([]);

    try {
      const { data: firData, error: firError } = await supabase
        .from('firs')
        .select('*')
        .eq('fir_number', firNumber.trim())
        .maybeSingle();

      if (firError) throw firError;

      if (!firData) {
        setError(t.notFound);
        return;
      }

      setFir(firData);

      const { data: timelineData, error: timelineError } = await supabase
        .from('case_timeline')
        .select('*')
        .eq('fir_id', firData.id)
        .order('created_at', { ascending: false });

      if (timelineError) throw timelineError;

      setTimeline(timelineData || []);
    } catch (err) {
      console.error('Error searching FIR:', err);
      setError(t.notFound);
    } finally {
      setLoading(false);
    }
  };

  const stages = ['fir', 'investigation', 'court', 'verdict'];
  const currentStageIndex = fir ? stages.indexOf(fir.stage) : -1;

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h1 className="text-3xl font-bold text-[#002B5B] mb-2">{t.title}</h1>
          <p className="text-gray-600 mb-6">{t.subtitle}</p>

          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="text"
                value={firNumber}
                onChange={(e) => setFirNumber(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="e.g., FIR2025001234"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600] focus:border-transparent outline-none"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-6 py-3 bg-[#F7A600] text-[#002B5B] rounded-lg font-semibold hover:bg-[#ffb820] transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <Search className="w-5 h-5" />
              {loading ? t.searching : t.search}
            </button>
          </div>

          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-2 text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {fir && (
          <>
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-[#002B5B]">{fir.fir_number}</h2>
                <span
                  className={`px-4 py-2 rounded-full text-white font-semibold ${
                    fir.status === 'closed' ? 'bg-green-600' : 'bg-orange-500'
                  }`}
                >
                  {t.status[fir.status]}
                </span>
              </div>

              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  {stages.map((stage, index) => (
                    <div key={stage} className="flex items-center flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold transition-all ${
                            index <= currentStageIndex
                              ? stageColors[stage as keyof typeof stageColors]
                              : 'bg-gray-300'
                          }`}
                        >
                          {index < currentStageIndex ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : index === currentStageIndex ? (
                            <Clock className="w-6 h-6" />
                          ) : (
                            index + 1
                          )}
                        </div>
                        <span className="text-sm mt-2 text-center font-medium">
                          {t.stage[stage as keyof typeof t.stage]}
                        </span>
                      </div>
                      {index < stages.length - 1 && (
                        <div
                          className={`h-1 flex-1 mx-2 transition-all ${
                            index < currentStageIndex ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-[#002B5B] mb-4">{t.details.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-500 text-sm">{t.details.type}:</span>
                    <p className="font-semibold">{fir.incident_type}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">{t.details.date}:</span>
                    <p className="font-semibold">{fir.incident_date}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">{t.details.location}:</span>
                    <p className="font-semibold">{fir.location}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">{t.details.district}:</span>
                    <p className="font-semibold">{fir.district}</p>
                  </div>
                </div>
              </div>
            </div>

            {timeline.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-[#002B5B] mb-6">{t.timeline.title}</h2>
                <div className="space-y-4">
                  {timeline.map((event, index) => (
                    <div key={event.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-[#F7A600] rounded-full flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        {index < timeline.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-300 mt-2"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <p className="font-semibold text-[#002B5B]">{event.description}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          {new Date(event.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
