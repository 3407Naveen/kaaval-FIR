import { HelpCircle, MessageCircle, Book, Phone } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  language: 'en' | 'ta';
}

export function Help({ language }: HelpProps) {
  const [chatOpen, setChatOpen] = useState(false);

  const content = {
    en: {
      title: 'Help Center',
      subtitle: 'Get assistance with Kaaval FIR',
      faqs: 'Frequently Asked Questions',
      chat: 'Chat with Kaaval Assistant',
      contact: 'Contact Information',
      faqList: [
        {
          q: 'How do I file an FIR online?',
          a: 'Sign in to your account, click on "File FIR" in the navigation menu, fill in the incident details, and submit.',
        },
        {
          q: 'Can I track my case status?',
          a: 'Yes, use the "Track Case" page and enter your FIR number to view real-time updates.',
        },
        {
          q: 'How long does investigation take?',
          a: 'Investigation timelines vary based on case complexity. You can track progress in real-time.',
        },
        {
          q: 'Can I upload evidence after filing?',
          a: 'Yes, you can upload additional evidence through your case tracking page.',
        },
      ],
    },
    ta: {
      title: 'உதவி மையம்',
      subtitle: 'காவல் FIR உதவி பெறுங்கள்',
      faqs: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      chat: 'காவல் உதவியாளருடன் அரட்டை',
      contact: 'தொடர்பு தகவல்',
      faqList: [
        {
          q: 'ஆன்லைனில் FIR எவ்வாறு பதிவு செய்வது?',
          a: 'உங்கள் கணக்கில் உள்நுழைந்து, வழிசெலுத்தல் மெனுவில் "FIR பதிவு" என்பதைக் கிளிக் செய்து, சம்பவ விவரங்களை நிரப்பி சமர்ப்பிக்கவும்.',
        },
        {
          q: 'என் வழக்கு நிலையை கண்காணிக்க முடியுமா?',
          a: 'ஆம், "வழக்கு கண்காணிப்பு" பக்கத்தைப் பயன்படுத்தி உங்கள் FIR எண்ணை உள்ளிட்டு நேரடி புதுப்பிப்புகளைக் காணலாம்.',
        },
        {
          q: 'விசாரணை எவ்வளவு காலம் எடுக்கும்?',
          a: 'விசாரணை காலவரையறைகள் வழக்கின் சிக்கலான தன்மையைப் பொறுத்து மாறுபடும். நீங்கள் நேரடியாக முன்னேற்றத்தை கண்காணிக்கலாம்.',
        },
        {
          q: 'பதிவு செய்த பிறகு ஆதாரங்களைப் பதிவேற்ற முடியுமா?',
          a: 'ஆம், உங்கள் வழக்கு கண்காணிப்பு பக்கத்தின் மூலம் கூடுதல் ஆதாரங்களைப் பதிவேற்றலாம்.',
        },
      ],
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <HelpCircle className="w-16 h-16 text-[#F7A600] mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-[#002B5B] mb-3">{t.title}</h1>
          <p className="text-gray-600 text-lg">{t.subtitle}</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-[#002B5B] mb-6 flex items-center gap-2">
            <Book className="w-6 h-6 text-[#F7A600]" />
            {t.faqs}
          </h2>
          <div className="space-y-6">
            {t.faqList.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                <h3 className="text-lg font-semibold text-[#002B5B] mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#002B5B] text-white rounded-xl shadow-lg p-8">
            <MessageCircle className="w-12 h-12 text-[#F7A600] mb-4" />
            <h2 className="text-2xl font-bold mb-3">{t.chat}</h2>
            <p className="text-gray-300 mb-6">
              {language === 'en'
                ? 'Get instant answers to your questions'
                : 'உங்கள் கேள்விகளுக்கு உடனடி பதில்களைப் பெறுங்கள்'}
            </p>
            <button
              onClick={() => setChatOpen(!chatOpen)}
              className="px-6 py-3 bg-[#F7A600] text-[#002B5B] rounded-lg font-semibold hover:bg-[#ffb820] transition-colors"
            >
              {language === 'en' ? 'Start Chat' : 'அரட்டையைத் தொடங்கு'}
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <Phone className="w-12 h-12 text-[#F7A600] mb-4" />
            <h2 className="text-2xl font-bold text-[#002B5B] mb-3">{t.contact}</h2>
            <div className="space-y-3 text-gray-600">
              <p>
                <strong>{language === 'en' ? 'Emergency:' : 'அவசர:'}</strong> 100
              </p>
              <p>
                <strong>{language === 'en' ? 'Women Helpline:' : 'பெண்கள் உதவி:'}</strong> 1091
              </p>
              <p>
                <strong>{language === 'en' ? 'Email:' : 'மின்னஞ்சல்:'}</strong>{' '}
                kaaval@tnpolice.gov.in
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
