import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Users, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface StatisticsProps {
  language: 'en' | 'ta';
}

export function Statistics({ language }: StatisticsProps) {
  const [stats, setStats] = useState({
    totalFirs: 0,
    thisMonth: 0,
    resolved: 0,
    pending: 0,
    byDistrict: [] as { district: string; count: number }[],
  });

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const { count: totalFirs } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true });

      const { count: resolved } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true })
        .eq('stage', 'verdict');

      const { count: pending } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true })
        .neq('stage', 'verdict');

      const firstDayOfMonth = new Date();
      firstDayOfMonth.setDate(1);

      const { count: thisMonth } = await supabase
        .from('firs')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', firstDayOfMonth.toISOString());

      const { data: districtData } = await supabase
        .from('firs')
        .select('district');

      const districtCounts: Record<string, number> = {};
      districtData?.forEach((item) => {
        districtCounts[item.district] = (districtCounts[item.district] || 0) + 1;
      });

      const byDistrict = Object.entries(districtCounts).map(([district, count]) => ({
        district,
        count,
      }));

      setStats({
        totalFirs: totalFirs || 0,
        thisMonth: thisMonth || 0,
        resolved: resolved || 0,
        pending: pending || 0,
        byDistrict,
      });
    } catch (error) {
      console.error('Error loading statistics:', error);
    }
  };

  const content = {
    en: {
      title: 'Platform Statistics',
      subtitle: 'Real-time insights into FIR data',
      totalFirs: 'Total FIRs',
      thisMonth: 'This Month',
      resolved: 'Resolved Cases',
      pending: 'Pending Cases',
      byDistrict: 'FIRs by District',
    },
    ta: {
      title: 'தள புள்ளிவிவரங்கள்',
      subtitle: 'FIR தரவுகளின் நேரடி நுண்ணறிவுகள்',
      totalFirs: 'மொத்த FIR கள்',
      thisMonth: 'இந்த மாதம்',
      resolved: 'தீர்க்கப்பட்ட வழக்குகள்',
      pending: 'நிலுவையில் உள்ள வழக்குகள்',
      byDistrict: 'மாவட்டம் வாரியான FIR கள்',
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#002B5B] mb-3 flex items-center justify-center gap-3">
            <BarChart3 className="w-10 h-10 text-[#F7A600]" />
            {t.title}
          </h1>
          <p className="text-gray-600 text-lg">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <FileText className="w-12 h-12 text-blue-500" />
              <span className="text-3xl font-bold text-[#002B5B]">{stats.totalFirs}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t.totalFirs}</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-12 h-12 text-orange-500" />
              <span className="text-3xl font-bold text-[#002B5B]">{stats.thisMonth}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t.thisMonth}</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-12 h-12 text-green-500" />
              <span className="text-3xl font-bold text-[#002B5B]">{stats.resolved}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t.resolved}</h3>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <FileText className="w-12 h-12 text-yellow-500" />
              <span className="text-3xl font-bold text-[#002B5B]">{stats.pending}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t.pending}</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#002B5B] mb-6">{t.byDistrict}</h2>
          <div className="space-y-4">
            {stats.byDistrict.map((item) => (
              <div key={item.district} className="flex items-center gap-4">
                <div className="w-32 font-medium text-gray-700">{item.district}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-8 overflow-hidden">
                  <div
                    className="bg-[#F7A600] h-full flex items-center justify-end pr-3 text-white font-semibold text-sm transition-all"
                    style={{
                      width: `${Math.max((item.count / stats.totalFirs) * 100, 5)}%`,
                    }}
                  >
                    {item.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
