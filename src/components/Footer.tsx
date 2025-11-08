import { Shield, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  language: 'en' | 'ta';
}

export function Footer({ language }: FooterProps) {
  const content = {
    en: {
      title: 'Kaaval FIR',
      subtitle: 'Digital Justice for Every Citizen',
      copyright: '© 2025 Tamil Nadu Police Prototype',
      disclaimer: 'This is a demonstration platform for digital governance.',
      contact: 'Contact Information',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      quickLinks: 'Quick Links',
      about: 'About',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      faq: 'FAQ',
    },
    ta: {
      title: 'காவல் FIR',
      subtitle: 'ஒவ்வொரு குடிமகனுக்கும் டிஜிட்டல் நீதி',
      copyright: '© 2025 தமிழ்நாடு காவல்துறை முன்மாதிரி',
      disclaimer: 'இது டிஜிட்டல் ஆளுமைக்கான ஒரு விளக்க தளம்.',
      contact: 'தொடர்பு விவரங்கள்',
      email: 'மின்னஞ்சல்',
      phone: 'தொலைபேசி',
      address: 'முகவரி',
      quickLinks: 'விரைவு இணைப்புகள்',
      about: 'பற்றி',
      privacy: 'தனியுரிமை கொள்கை',
      terms: 'சேவை விதிமுறைகள்',
      faq: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    },
  };

  const t = content[language];

  return (
    <footer className="bg-[#002B5B] text-white mt-auto">
      <div className="h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-10 h-10 text-[#F7A600]" />
              <div>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="text-[#F7A600] text-sm">{t.subtitle}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">{t.disclaimer}</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F7A600]">{t.contact}</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F7A600]" />
                <span className="text-sm">kaaval@tnpolice.gov.in</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F7A600]" />
                <span className="text-sm">100 / 1091</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#F7A600]" />
                <span className="text-sm">Chennai, Tamil Nadu</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F7A600]">{t.quickLinks}</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm hover:text-[#F7A600] transition-colors">
                  {t.about}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-[#F7A600] transition-colors">
                  {t.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-[#F7A600] transition-colors">
                  {t.terms}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-[#F7A600] transition-colors">
                  {t.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#F7A600]/20 text-center">
          <p className="text-sm text-gray-400">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
