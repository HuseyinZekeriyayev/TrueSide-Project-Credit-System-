import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { 
  Shield, 
  Smartphone, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  Database,
  Building2,
  Zap,
  Lock,
  LineChart,
  FileCheck,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full mb-6 text-sm">
              <Zap className="size-4" />
              <span>Yeni Nəsil Mikrokredit Sistemi</span>
            </div>
            <h1 className="text-5xl text-gray-900 mb-6">
              Rəqəmsal İdentifikasiya ilə Etibarlı Kredit
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              ASAN İmza və alternativ məlumat analizi vasitəsilə bank tarixçəsi olmadan belə kredit imkanı əldə edin.
            </p>
            <div className="flex gap-4">
              <Link to="/register">
                <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700">
                  İndi Başla
                  <ArrowRight className="size-5" />
                </Button>
              </Link>
              <Link to="#how-it-works">
                <Button size="lg" variant="outline" className="gap-2">
                  <LineChart className="size-5" />
                  Necə İşləyir
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t">
              <div>
                <div className="text-3xl text-blue-600 mb-1">15K+</div>
                <div className="text-sm text-gray-600">Aktiv İstifadəçi</div>
              </div>
              <div>
                <div className="text-3xl text-green-600 mb-1">98%</div>
                <div className="text-sm text-gray-600">Təsdiq Dərəcəsi</div>
              </div>
              <div>
                <div className="text-3xl text-purple-600 mb-1">24/7</div>
                <div className="text-sm text-gray-600">Xidmət</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="size-10" />
                <div>
                  <div className="text-sm opacity-90">Sizin Etibar Balınız</div>
                  <div className="text-3xl">85 / 100</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="size-5 text-green-300" />
                    <span className="text-sm">Rəqəmsal Kimlik</span>
                  </div>
                  <span className="text-sm">✓ Təsdiqləndi</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <div className="flex items-center gap-2">
                    <Smartphone className="size-5 text-blue-300" />
                    <span className="text-sm">Mobil Aktivlik</span>
                  </div>
                  <span className="text-sm">+25 bal</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <div className="flex items-center gap-2">
                    <Database className="size-5 text-purple-300" />
                    <span className="text-sm">Dövlət Məlumatları</span>
                  </div>
                  <span className="text-sm">+30 bal</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-green-300" />
                    <span className="text-sm">Ödəniş Tarixi</span>
                  </div>
                  <span className="text-sm">+30 bal</span>
                </div>
              </div>
              
              <Button className="w-full mt-6 bg-white text-blue-600 hover:bg-gray-100">
                Kredit Müraciəti Et
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">Əsas Xüsusiyyətlər</h2>
            <p className="text-xl text-gray-600">Sistemin üstünlükləri və imkanları</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="size-6 text-blue-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Rəqəmsal İdentifikasiya</h3>
              <p className="text-gray-600 mb-4">
                ASAN İmza və SİMA İmza vasitəsilə təhlükəsiz kimlik təsdiqi. Bir dəfə qeydiyyat, həmişəlik istifadə.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Dövlət səviyyəsində təhlükəsizlik
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Sürətli təsdiq prosesi
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Bütün platformalarda istifadə
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Database className="size-6 text-purple-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Alternativ Məlumat Analizi</h3>
              <p className="text-gray-600 mb-4">
                Mobil, kommunal, sosial və dövlət məlumatlarınızın təhlili ilə real etibar dərəcəsi.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Mobil operator məlumatları
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Kommunal ödəniş tarixçəsi
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Vergi və DYP məlumatları
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="size-6 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Dinamik Etibar Balı</h3>
              <p className="text-gray-600 mb-4">
                0-100 arası etibar balı. Hər ödəniş və aktiv fəaliyyət balınızı avtomatik artırır.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Real vaxt yeniləmə
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Şəffaf hesablama
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Progressiv artım
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">Necə İşləyir?</h2>
            <p className="text-xl text-gray-600">3 addımda kredit imkanı</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
                1
              </div>
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileCheck className="size-8 text-blue-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Qeydiyyat və Kimlik Təsdiqi</h3>
              <p className="text-gray-600">
                ASAN İmza və ya SİMA İmza ilə rəqəmsal kimlik yaradın. Proses 2-3 dəqiqə çəkir.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
                2
              </div>
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <LineChart className="size-8 text-purple-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Məlumat Analizi və Skorlaşdırma</h3>
              <p className="text-gray-600">
                Sistem alternativ məlumatlarınızı təhlil edərək etibar balınızı hesablayır.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
                3
              </div>
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="size-8 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Kredit Müraciəti</h3>
              <p className="text-gray-600">
                Yüksək etibar balı ilə sürətli kredit təsdiqi və vəsaitlərin alınması.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Banks */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Building2 className="size-12" />
                <h2 className="text-4xl">Banklar və Fintech üçün</h2>
              </div>
              <p className="text-xl text-blue-100 mb-8">
                Platformamıza qoşularaq müştərilərinizin etibar balını real vaxtda əldə edin və risk idarəetməsini təkmilləşdirin.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-lg mb-1">Real Vaxt Etibar Sorğuları</div>
                    <div className="text-blue-100 text-sm">API vasitəsilə müştəri məlumatlarına dərhal çıxış</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-lg mb-1">Vizual Analitika Paneli</div>
                    <div className="text-blue-100 text-sm">Ətraflı məlumat və qrafiklər ilə qərar dəstəyi</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-lg mb-1">Risk Azaldılması</div>
                    <div className="text-blue-100 text-sm">Alternativ məlumatlarla daha dəqiq qiymətləndirmə</div>
                  </div>
                </li>
              </ul>
              <Link to="/bank-dashboard">
                <Button size="lg" variant="outline" className="gap-2 bg-white text-blue-600 hover:bg-gray-100 border-0">
                  Bank Panelini Kəşf Et
                  <ArrowRight className="size-5" />
                </Button>
              </Link>
            </div>
            
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/20 p-6 rounded-xl">
                  <Users className="size-8 mb-3 text-blue-200" />
                  <div className="text-3xl mb-1">15K+</div>
                  <div className="text-sm text-blue-100">Yoxlanılmış İstifadəçi</div>
                </div>
                <div className="bg-white/20 p-6 rounded-xl">
                  <Lock className="size-8 mb-3 text-green-200" />
                  <div className="text-3xl mb-1">100%</div>
                  <div className="text-sm text-blue-100">Təhlükəsiz Məlumat</div>
                </div>
                <div className="bg-white/20 p-6 rounded-xl">
                  <Zap className="size-8 mb-3 text-yellow-200" />
                  <div className="text-3xl mb-1"><2s</div>
                  <div className="text-sm text-blue-100">Sorğu Vaxtı</div>
                </div>
                <div className="bg-white/20 p-6 rounded-xl">
                  <TrendingUp className="size-8 mb-3 text-purple-200" />
                  <div className="text-3xl mb-1">95%</div>
                  <div className="text-sm text-blue-100">Dəqiqlik</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl text-gray-900 mb-6">Kredit İmkanınızı İndi Öyrənin</h2>
          <p className="text-xl text-gray-600 mb-8">
            2 dəqiqə ərzində qeydiyyatdan keçin və etibar balınızı əldə edin. Bank tarixçəsi tələb olunmur.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700">
                Pulsuz Başla
                <ArrowRight className="size-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="gap-2">
                Hesabınız var? Giriş edin
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
