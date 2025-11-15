import { Shield, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo və haqqında */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="size-8 text-blue-500" />
              <div className="flex flex-col">
                <span className="text-white">TrustCredit</span>
                <span className="text-xs text-blue-400">Rəqəmsal Mikrokredit</span>
              </div>
            </div>
            <p className="text-sm">
              Rəqəmsal identifikasiya və alternativ məlumat analizi əsasında etibarlı mikrokredit sistemi.
            </p>
          </div>

          {/* Xidmətlər */}
          <div>
            <h3 className="text-white mb-4">Xidmətlər</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/register" className="hover:text-blue-400 transition-colors">Rəqəmsal İdentifikasiya</Link></li>
              <li><Link to="/#features" className="hover:text-blue-400 transition-colors">Etibar Balı</Link></li>
              <li><Link to="/apply-credit" className="hover:text-blue-400 transition-colors">Kredit Müraciəti</Link></li>
              <li><Link to="/bank-dashboard" className="hover:text-blue-400 transition-colors">Bank Paneli</Link></li>
            </ul>
          </div>

          {/* Şirkət */}
          <div>
            <h3 className="text-white mb-4">Şirkət</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/#about" className="hover:text-blue-400 transition-colors">Haqqımızda</Link></li>
              <li><Link to="/#how-it-works" className="hover:text-blue-400 transition-colors">Necə İşləyir</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Məxfilik Siyasəti</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">İstifadə Şərtləri</a></li>
            </ul>
          </div>

          {/* Əlaqə */}
          <div>
            <h3 className="text-white mb-4">Əlaqə</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="size-4" />
                <a href="tel:+994124041212" className="hover:text-blue-400 transition-colors">+994 12 404 12 12</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4" />
                <a href="mailto:info@trustcredit.az" className="hover:text-blue-400 transition-colors">info@trustcredit.az</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4" />
                <span>Bakı, Azərbaycan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>© 2025 TrustCredit. Bütün hüquqlar qorunur.</p>
        </div>
      </div>
    </footer>
  );
}
