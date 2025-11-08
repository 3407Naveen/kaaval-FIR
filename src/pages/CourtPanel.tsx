import { useEffect, useState } from 'react';
import { Scale, FileText } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, FIR } from '../lib/supabase';

interface CourtPanelProps {
  language: 'en' | 'ta';
}

export function CourtPanel({ language }: CourtPanelProps) {
  const { profile } = useAuth();
  const [firs, setFirs] = useState<FIR[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFir, setSelectedFir] = useState<FIR | null>(null);
  const [verdictForm, setVerdictForm] = useState({
    verdict_type: 'pending',
    verdict_details: '',
    sentence: '',
  });

  useEffect(() => {
    if (profile?.role === 'court') {
      loadCases();
    }
  }, [profile]);

  const loadCases = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('firs')
        .select('*')
        .eq('stage', 'court')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setFirs(data || []);
    } catch (error) {
      console.error('Error loading cases:', error);
    } finally {
      setLoading(false);
    }
  };

  const content = {
    en: {
      title: 'Court Panel',
      subtitle: 'Review cases and declare verdicts',
      table: {
        firNumber: 'FIR Number',
        type: 'Type',
        date: 'Date Filed',
        action: 'Action',
      },
      actions: {
        review: 'Review & Verdict',
      },
      verdictForm: {
        title: 'Declare Verdict',
        type: 'Verdict Type',
        details: 'Verdict Details',
        sentence: 'Sentence (if guilty)',
        submit: 'Submit Verdict',
        cancel: 'Cancel',
        types: {
          pending: 'Pending',
          guilty: 'Guilty',
          dismissed: 'Dismissed',
          acquitted: 'Acquitted',
        },
      },
      noData: 'No cases in court',
    },
    ta: {
      title: 'நீதிமன்ற பேனல்',
      subtitle: 'வழக்குகளை மதிப்பாய்வு செய்து தீர்ப்புகளை அறிவிக்கவும்',
      table: {
        firNumber: 'FIR எண்',
        type: 'வகை',
        date: 'பதிவு தேதி',
        action: 'செயல்',
      },
      actions: {
        review: 'மதிப்பாய்வு மற்றும் தீர்ப்பு',
      },
      verdictForm: {
        title: 'தீர்ப்பை அறிவிக்கவும்',
        type: 'தீர்ப்பு வகை',
        details: 'தீர்ப்பு விவரங்கள்',
        sentence: 'தண்டனை (குற்றவாளி என்றால்)',
        submit: 'தீர்ப்பை சமர்ப்பிக்கவும்',
        cancel: 'ரத்து செய்',
        types: {
          pending: 'நிலுவையில்',
          guilty: 'குற்றவாளி',
          dismissed: 'தள்ளுபடி',
          acquitted: 'விடுவிக்கப்பட்டது',
        },
      },
      noData: 'நீதிமன்றத்தில் வழக்குகள் இல்லை',
    },
  };

  const t = content[language];

  if (profile?.role !== 'court') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <Scale className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            {language === 'en' ? 'Access denied. Court officials only.' : 'அணுகல் மறுக்கப்பட்டது. நீதிமன்ற அதிகாரிகள் மட்டும்.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-[#002B5B] flex items-center gap-3">
                <Scale className="w-8 h-8 text-[#F7A600]" />
                {t.title}
              </h1>
              <p className="text-gray-600 mt-2">{t.subtitle}</p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin w-12 h-12 border-4 border-[#F7A600] border-t-transparent rounded-full mx-auto"></div>
            </div>
          ) : firs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">{t.noData}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      {t.table.firNumber}
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      {t.table.type}
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      {t.table.date}
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      {t.table.action}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {firs.map((fir) => (
                    <tr key={fir.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 text-sm font-medium text-[#002B5B]">
                        {fir.fir_number}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">{fir.incident_type}</td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {new Date(fir.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => setSelectedFir(fir)}
                          className="px-3 py-1 bg-[#F7A600] text-[#002B5B] rounded text-sm font-semibold hover:bg-[#ffb820]"
                        >
                          {t.actions.review}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedFir && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-[#002B5B] mb-6">
                {t.verdictForm.title} - {selectedFir.fir_number}
              </h2>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-2">
                  <strong>{t.table.type}:</strong> {selectedFir.incident_type}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Description:</strong> {selectedFir.description}
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.verdictForm.type}
                  </label>
                  <select
                    value={verdictForm.verdict_type}
                    onChange={(e) =>
                      setVerdictForm({ ...verdictForm, verdict_type: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                  >
                    <option value="pending">{t.verdictForm.types.pending}</option>
                    <option value="guilty">{t.verdictForm.types.guilty}</option>
                    <option value="dismissed">{t.verdictForm.types.dismissed}</option>
                    <option value="acquitted">{t.verdictForm.types.acquitted}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.verdictForm.details}
                  </label>
                  <textarea
                    value={verdictForm.verdict_details}
                    onChange={(e) =>
                      setVerdictForm({ ...verdictForm, verdict_details: e.target.value })
                    }
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                  />
                </div>

                {verdictForm.verdict_type === 'guilty' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.verdictForm.sentence}
                    </label>
                    <input
                      type="text"
                      value={verdictForm.sentence}
                      onChange={(e) =>
                        setVerdictForm({ ...verdictForm, sentence: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setSelectedFir(null)}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
                >
                  {t.verdictForm.cancel}
                </button>
                <button
                  onClick={() => {
                    setSelectedFir(null);
                    setVerdictForm({ verdict_type: 'pending', verdict_details: '', sentence: '' });
                  }}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
                >
                  {t.verdictForm.submit}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
