import { Shield, Zap, TrendingUp, Users, CheckCircle, ArrowRight, Smartphone, Building2, FileCheck } from 'lucide-react';
import { Button } from './ui/button';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">TrustScore</h1>
              <p className="text-xs text-gray-600">Rəqəmsal Mikrokredit Sistemi</p>
            </div>
          </div>
          <Button onClick={onGetStarted}>
            Daxil ol
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-6">
            🚀 Azərbaycanda İlk Rəqəmsal Etibar Sistemi
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Bank Tarixçəniz Yoxdursa Belə,
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> Kredit Əldə Edin</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            ASAN İmza ilə kimliyinizi təsdiqləyin. Mobil, kommunal və sosial məlumatlarınız əsasında etibar balı qazanın. Dərhal mikrokredit alın.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={onGetStarted} className="text-lg px-8">
              İndi Başla <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Necə İşləyir?
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">5,000+</div>
              <div className="text-sm text-gray-600">Qeydiyyatlı İstifadəçi</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">₼2.5M</div>
              <div className="text-sm text-gray-600">Verilmiş Kreditlər</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
              <div className="text-sm text-gray-600">Təsdiq Nisbəti</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Sistem Necə İşləyir?</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Üç sadə addımda rəqəmsal identifikasiya və etibar balı əldə edin
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                1
              </div>
              <div className="border-2 border-blue-200 rounded-xl p-6 bg-blue-50 h-full">
                <FileCheck className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="font-bold text-gray-900 mb-3">Rəqəmsal İdentifikasiya</h4>
                <p className="text-gray-600 text-sm">
                  ASAN İmza və ya SİMA İmza vasitəsilə kimliyinizi təsdiqləyin. Prosess 2 dəqiqə çəkir.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                2
              </div>
              <div className="border-2 border-purple-200 rounded-xl p-6 bg-purple-50 h-full">
                <Smartphone className="w-12 h-12 text-purple-600 mb-4" />
                <h4 className="font-bold text-gray-900 mb-3">Məlumat Analizi</h4>
                <p className="text-gray-600 text-sm">
                  Mobil operator, kommunal ödənişlər və dövlət xidmətləri məlumatlarınız təhlil edilir.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                3
              </div>
              <div className="border-2 border-green-200 rounded-xl p-6 bg-green-50 h-full">
                <TrendingUp className="w-12 h-12 text-green-600 mb-4" />
                <h4 className="font-bold text-gray-900 mb-3">Etibar Balı & Kredit</h4>
                <p className="text-gray-600 text-sm">
                  0-100 aralığında etibar balı alın və dərhal kredit müraciəti göndərin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Ənənəvi Bankların Tələb Etmədiyi İmkanlar
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900">Bank Tarixçəsi Tələb Olunmur</div>
                    <div className="text-sm text-gray-600">Alternativ məlumatlar əsasında qiymətləndirmə</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900">Sürətli Təsdiq Prosesi</div>
                    <div className="text-sm text-gray-600">5 dəqiqədə avtomatik qiymətləndirmə</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900">Şəffaf Prosedur</div>
                    <div className="text-sm text-gray-600">Etibar balınızı real vaxtda izləyin</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900">Dinamik Bal Artımı</div>
                    <div className="text-sm text-gray-600">Vaxtında ödənişlə balınızı artırın</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-6">Etibar Balı Nədir?</h4>
              <p className="mb-6 opacity-90">
                0-100 aralığında hesablanan etibar balınız, maliyyə etibarlılığınızı göstərir. Bal artdıqca:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                  <span>Kredit məbləği artır (₼500 - ₼10,000)</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                  <span>Faiz dərəcəsi azalır (12% - 24%)</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">✓</div>
                  <span>Risk səviyyəsi yaxşılaşır</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Banks */}
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Building2 className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h3 className="text-3xl font-bold mb-4">Bank və Fintech Şirkətləri Üçün</h3>
            <p className="text-gray-300 mb-8 text-lg">
              TrustScore platforması vasitəsilə müştərilərinizin real vaxtda etibar ballarını yoxlayın və risk qiymətləndirməsi aparın.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 rounded-lg p-6">
                <Zap className="w-8 h-8 text-yellow-400 mb-3 mx-auto" />
                <div className="font-semibold mb-2">Real-Time API</div>
                <div className="text-sm text-gray-300">Dərhal etibar sorğusu</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Shield className="w-8 h-8 text-green-400 mb-3 mx-auto" />
                <div className="font-semibold mb-2">Təhlükəsiz Məlumat</div>
                <div className="text-sm text-gray-300">Kriptoqrafik şifrələmə</div>
              </div>
              <div className="bg-white/10 rounded-lg p-6">
                <Users className="w-8 h-8 text-purple-400 mb-3 mx-auto" />
                <div className="font-semibold mb-2">Geniş Müştəri Bazası</div>
                <div className="text-sm text-gray-300">5000+ təsdiqlənmiş istifadəçi</div>
              </div>
            </div>
            <Button size="lg" variant="outline" className="bg-white text-gray-900 hover:bg-gray-100">
              Bank Paneli İçin Qeydiyyat
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Rəqəmsal Maliyyə Gələcəyinizi İndi Qurun
          </h3>
          <p className="text-blue-100 mb-8 text-lg">
            Qeydiyyatdan keçin və ilk etibar balınızı dərhal əldə edin
          </p>
          <Button size="lg" onClick={onGetStarted} className="bg-white text-blue-600 hover:bg-gray-100">
            Pulsuz Qeydiyyat <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-bold">TrustScore</span>
              </div>
              <p className="text-sm">
                Azərbaycanda ilk rəqəmsal etibar və mikrokredit platforması
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Məhsul</h4>
              <ul className="space-y-2 text-sm">
                <li>Rəqəmsal İD</li>
                <li>Etibar Balı</li>
                <li>Mikrokredit</li>
                <li>API Xidmətləri</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Şirkət</h4>
              <ul className="space-y-2 text-sm">
                <li>Haqqımızda</li>
                <li>Karyera</li>
                <li>Bloq</li>
                <li>Əlaqə</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Hüquqi</h4>
              <ul className="space-y-2 text-sm">
                <li>İstifadə Şərtləri</li>
                <li>Məxfilik Siyasəti</li>
                <li>Lisenziyalar</li>
                <li>KVKK</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            © 2024 TrustScore. Bütün hüquqlar qorunur.
          </div>
        </div>
      </footer>
    </div>
  );
}
