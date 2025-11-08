import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, FileText, Upload, User, MapPin, Calendar, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface FileFIRProps {
  onNavigate: (page: string) => void;
  language: 'en' | 'ta';
}

export function FileFIR({ onNavigate, language }: FileFIRProps) {
  const { user, profile } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [firNumber, setFirNumber] = useState('');
  const [formData, setFormData] = useState({
    incident_type: '',
    incident_date: '',
    incident_time: '',
    location: '',
    district: '',
    description: '',
    priority: 'medium' as const,
  });

  const content = {
    en: {
      title: 'File FIR Online',
      steps: ['Personal Info', 'Incident Details', 'Review & Submit'],
      personalInfo: {
        title: 'Personal Information',
        name: 'Full Name',
        phone: 'Phone Number',
        address: 'Address',
        district: 'District',
      },
      incidentDetails: {
        title: 'Incident Details',
        type: 'Type of Incident',
        date: 'Date of Incident',
        time: 'Time of Incident',
        location: 'Location',
        district: 'District',
        description: 'Detailed Description',
        priority: 'Priority Level',
        priorityLevels: {
          low: 'Low',
          medium: 'Medium',
          high: 'High',
          critical: 'Critical',
        },
      },
      review: {
        title: 'Review & Submit',
        subtitle: 'Please review your information before submitting',
      },
      buttons: {
        next: 'Next',
        previous: 'Previous',
        submit: 'Submit FIR',
        submitting: 'Submitting...',
      },
      success: {
        title: 'FIR Submitted Successfully!',
        firNumber: 'Your FIR Number',
        message: 'Your complaint has been registered. You can track your case using the FIR number above.',
        track: 'Track Case',
        home: 'Go Home',
      },
    },
    ta: {
      title: 'ஆன்லைனில் FIR பதிவு செய்க',
      steps: ['தனிப்பட்ட தகவல்', 'சம்பவ விவரங்கள்', 'மதிப்பாய்வு மற்றும் சமர்ப்பிப்பு'],
      personalInfo: {
        title: 'தனிப்பட்ட தகவல்',
        name: 'முழு பெயர்',
        phone: 'தொலைபேசி எண்',
        address: 'முகவரி',
        district: 'மாவட்டம்',
      },
      incidentDetails: {
        title: 'சம்பவ விவரங்கள்',
        type: 'சம்பவ வகை',
        date: 'சம்பவம் நடந்த தேதி',
        time: 'சம்பவம் நடந்த நேரம்',
        location: 'இடம்',
        district: 'மாவட்டம்',
        description: 'விரிவான விளக்கம்',
        priority: 'முன்னுரிமை நிலை',
        priorityLevels: {
          low: 'குறைந்த',
          medium: 'நடுத்தர',
          high: 'உயர்ந்த',
          critical: 'அவசர',
        },
      },
      review: {
        title: 'மதிப்பாய்வு மற்றும் சமர்ப்பிப்பு',
        subtitle: 'சமர்ப்பிப்பதற்கு முன் உங்கள் தகவலை மதிப்பாய்வு செய்யவும்',
      },
      buttons: {
        next: 'அடுத்து',
        previous: 'முந்தைய',
        submit: 'FIR சமர்ப்பிக்கவும்',
        submitting: 'சமர்ப்பிக்கிறது...',
      },
      success: {
        title: 'FIR வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!',
        firNumber: 'உங்கள் FIR எண்',
        message: 'உங்கள் புகார் பதிவு செய்யப்பட்டுள்ளது. மேலே உள்ள FIR எண்ணைப் பயன்படுத்தி உங்கள் வழக்கைக் கண்காணிக்கலாம்.',
        track: 'வழக்கு கண்காணிப்பு',
        home: 'முகப்புக்கு செல்',
      },
    },
  };

  const t = content[language];

  const incidentTypes = [
    'Theft', 'Assault', 'Fraud', 'Robbery', 'Domestic Violence',
    'Cybercrime', 'Missing Person', 'Traffic Accident', 'Other',
  ];

  const districts = [
    'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli',
    'Tiruppur', 'Erode', 'Vellore', 'Thoothukudi', 'Dindigul', 'Thanjavur',
  ];

  const generateFIRNumber = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    return `FIR${year}${random}`;
  };

  const handleSubmit = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const newFirNumber = generateFIRNumber();

      const { error: firError } = await supabase.from('firs').insert({
        fir_number: newFirNumber,
        citizen_id: user.id,
        ...formData,
        status: 'filed',
        stage: 'fir',
      });

      if (firError) throw firError;

      const { error: timelineError } = await supabase.from('case_timeline').insert({
        fir_id: (await supabase.from('firs').select('id').eq('fir_number', newFirNumber).single()).data?.id,
        event_type: 'fir_filed',
        description: `FIR ${newFirNumber} filed by citizen`,
        performed_by: user.id,
      });

      if (timelineError) throw timelineError;

      setFirNumber(newFirNumber);
      setStep(4);
    } catch (error) {
      console.error('Error submitting FIR:', error);
      alert(language === 'en' ? 'Failed to submit FIR. Please try again.' : 'FIR சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setLoading(false);
    }
  };

  if (!user || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            {language === 'en' ? 'Please sign in to file an FIR' : 'FIR பதிவு செய்ய உள்நுழையவும்'}
          </p>
          <button
            onClick={() => onNavigate('login')}
            className="px-6 py-2 bg-[#F7A600] text-[#002B5B] rounded-lg font-semibold hover:bg-[#ffb820]"
          >
            {language === 'en' ? 'Sign In' : 'உள்நுழை'}
          </button>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-[#002B5B] mb-4">{t.success.title}</h2>
          <div className="bg-[#002B5B] text-white rounded-lg p-6 mb-6">
            <p className="text-sm text-gray-300 mb-2">{t.success.firNumber}</p>
            <p className="text-3xl font-bold text-[#F7A600]">{firNumber}</p>
          </div>
          <p className="text-gray-600 mb-8">{t.success.message}</p>
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('track')}
              className="flex-1 px-6 py-3 bg-[#F7A600] text-[#002B5B] rounded-lg font-semibold hover:bg-[#ffb820]"
            >
              {t.success.track}
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
            >
              {t.success.home}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-[#002B5B] mb-8 flex items-center gap-3">
            <FileText className="w-8 h-8 text-[#F7A600]" />
            {t.title}
          </h1>

          <div className="flex items-center justify-between mb-8">
            {t.steps.map((stepName, index) => (
              <div key={index} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      step > index + 1
                        ? 'bg-green-500 text-white'
                        : step === index + 1
                        ? 'bg-[#F7A600] text-[#002B5B]'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {step > index + 1 ? '✓' : index + 1}
                  </div>
                  <span className="text-sm mt-2 text-center">{stepName}</span>
                </div>
                {index < t.steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 ${
                      step > index + 1 ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-[#002B5B] mb-6 flex items-center gap-2">
                <User className="w-6 h-6" />
                {t.personalInfo.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.personalInfo.name}
                  </label>
                  <input
                    type="text"
                    value={profile.full_name}
                    readOnly
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.personalInfo.phone}
                  </label>
                  <input
                    type="text"
                    value={profile.phone}
                    readOnly
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.personalInfo.address}
                </label>
                <textarea
                  value={profile.address || ''}
                  readOnly
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.personalInfo.district}
                </label>
                <input
                  type="text"
                  value={profile.district || ''}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-[#002B5B] mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6" />
                {t.incidentDetails.title}
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.incidentDetails.type}
                </label>
                <select
                  value={formData.incident_type}
                  onChange={(e) => setFormData({ ...formData, incident_type: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                >
                  <option value="">Select Type</option>
                  {incidentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    {t.incidentDetails.date}
                  </label>
                  <input
                    type="date"
                    value={formData.incident_date}
                    onChange={(e) => setFormData({ ...formData, incident_date: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="inline w-4 h-4 mr-1" />
                    {t.incidentDetails.time}
                  </label>
                  <input
                    type="time"
                    value={formData.incident_time}
                    onChange={(e) => setFormData({ ...formData, incident_time: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.incidentDetails.location}
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.incidentDetails.district}
                </label>
                <select
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                >
                  <option value="">Select District</option>
                  {districts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.incidentDetails.description}
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F7A600]"
                  placeholder="Provide detailed description of the incident..."
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-[#002B5B] mb-2">
                {t.review.title}
              </h2>
              <p className="text-gray-600 mb-6">{t.review.subtitle}</p>

              <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><span className="text-gray-500">Name:</span> {profile.full_name}</div>
                    <div><span className="text-gray-500">Phone:</span> {profile.phone}</div>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <h3 className="font-semibold text-gray-700 mb-2">Incident Details</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-500">Type:</span> {formData.incident_type}</div>
                    <div><span className="text-gray-500">Date:</span> {formData.incident_date}</div>
                    <div><span className="text-gray-500">Time:</span> {formData.incident_time}</div>
                    <div><span className="text-gray-500">Location:</span> {formData.location}</div>
                    <div><span className="text-gray-500">District:</span> {formData.district}</div>
                    <div><span className="text-gray-500">Description:</span> {formData.description}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                disabled={loading}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 flex items-center gap-2 disabled:opacity-50"
              >
                <ArrowLeft className="w-5 h-5" />
                {t.buttons.previous}
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={
                  step === 2 &&
                  (!formData.incident_type ||
                    !formData.incident_date ||
                    !formData.incident_time ||
                    !formData.location ||
                    !formData.district ||
                    !formData.description)
                }
                className="ml-auto px-6 py-3 bg-[#F7A600] text-[#002B5B] rounded-lg font-semibold hover:bg-[#ffb820] flex items-center gap-2 disabled:opacity-50"
              >
                {t.buttons.next}
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="ml-auto px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? t.buttons.submitting : t.buttons.submit}
                <Upload className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
