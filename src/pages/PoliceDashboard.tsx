import { useEffect, useState } from 'react';
import { Shield, FileText, Search, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, FIR } from '../lib/supabase';

interface PoliceDashboardProps {
  onNavigate: (page: string) => void;
  language: 'en' | 'ta';
}

export function PoliceDashboard({ onNavigate, language }: PoliceDashboardProps) {
  const { profile } = useAuth();
  const [firs, setFirs] = useState<FIR[]>([]);
  const [filter, setFilter] = useState<'all' | 'assigned' | 'pending'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile?.role === 'police') {
      loadFIRs();
    }
  }, [profile, filter]);

  const loadFIRs = async () => {
    setLoading(true);
    try {
      let query = supabase.from('firs').select('*').order('created_at', { ascending: false });

      if (filter === 'assigned' && profile) {
        query = query.eq('assigned_officer_id', profile.id);
      } else if (filter === 'pending') {
        query = query.is('assigned_officer_id', null);
      }

      const { data, error } = await query;

      if (error) throw error;
      setFirs(data || []);
    } catch (error) {
      console.error('Error loading FIRs:', error);
    } finally {
      setLoading(false);
    }
  };

  const assignToSelf = async (firId: string) => {
    if (!profile) return;

    try {
      const { error } = await supabase
        .from('firs')
        .update({
          assigned_officer_id: profile.id,
          status: 'under_investigation',
          stage: 'investigation',
          updated_at: new Date().toISOString(),
        })
        .eq('id', firId);

      if (error) throw error;

      const { error: timelineError } = await supabase.from('case_timeline').insert({
        fir_id: firId,
        event_type: 'investigation_started',
        description: `Investigation started by Officer ${profile.badge_number || profile.full_name}`,
        performed_by: profile.id,
      });

      if (timelineError) throw timelineError;

      loadFIRs();
    } catch (error) {
      console.error('Error assigning FIR:', error);
    }
  };

  const content = {
    en: {
      title: 'Police Dashboard',
      subtitle: 'Manage FIRs and investigations',
      filters: {
        all: 'All FIRs',
        assigned: 'Assigned to Me',
        pending: 'Unassigned',
      },
      table: {
        firNumber: 'FIR Number',
        type: 'Type',
        date: 'Date',
        location: 'Location',
        status: 'Status',
        action: 'Action',
      },
      actions: {
        assign: 'Assign to Me',
        view: 'View Details',
      },
      noData: 'No FIRs found',
    },
    ta: {
      title: 'காவல் டாஷ்போர்டு',
      subtitle: 'FIR கள் மற்றும் விசாரணைகளை நிர்வகிக்கவும்',
      filters: {
        all: 'அனைத்து FIR கள்',
        assigned: 'எனக்கு ஒதுக்கப்பட்டது',
        pending: 'ஒதுக்கப்படாதவை',
      },
      table: {
        firNumber: 'FIR எண்',
        type: 'வகை',
        date: 'தேதி',
        location: 'இடம்',
        status: 'நிலை',
        action: 'செயல்',
      },
      actions: {
        assign: 'எனக்கு ஒதுக்கு',
        view: 'விவரங்களைக் காண்க',
      },
      noData: 'FIR கள் இல்லை',
    },
  };

  const t = content[language];

  if (profile?.role !== 'police') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">
            {language === 'en' ? 'Access denied. Police officers only.' : 'அணுகல் மறுக்கப்பட்டது. காவல் அதிகாரிகள் மட்டும்.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-[#002B5B] flex items-center gap-3">
                <Shield className="w-8 h-8 text-[#F7A600]" />
                {t.title}
              </h1>
              <p className="text-gray-600 mt-2">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex gap-3 mb-6">
            {(['all', 'assigned', 'pending'] as const).map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === filterType
                    ? 'bg-[#F7A600] text-[#002B5B]'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t.filters[filterType]}
              </button>
            ))}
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
                      {t.table.location}
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      {t.table.status}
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
                      <td className="px-4 py-4 text-sm text-gray-600">{fir.location}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            fir.status === 'filed'
                              ? 'bg-blue-100 text-blue-700'
                              : fir.status === 'under_investigation'
                              ? 'bg-orange-100 text-orange-700'
                              : fir.status === 'in_court'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {fir.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        {!fir.assigned_officer_id && (
                          <button
                            onClick={() => assignToSelf(fir.id)}
                            className="px-3 py-1 bg-[#F7A600] text-[#002B5B] rounded text-sm font-semibold hover:bg-[#ffb820]"
                          >
                            {t.actions.assign}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
