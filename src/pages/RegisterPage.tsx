import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { Badge } from '../components/ui/badge';
import { 
  Shield, 
  User, 
  Mail, 
  Phone, 
  Lock, 
  CheckCircle,
  AlertCircle,
  Building2
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<'individual' | 'bank'>('individual');
  const [showAsanModal, setShowAsanModal] = useState(false);
  const [asanVerified, setAsanVerified] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    fin: '',
    bankName: '',
    bankLicense: '',
    acceptTerms: false
  });

  const handleAsanVerification = () => {
    setShowAsanModal(true);
    // Simulyasiya: 2 saniyə sonra təsdiqlənmiş sayılır
    setTimeout(() => {
      setAsanVerified(true);
      setShowAsanModal(false);
      setStep(3);
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userType === 'individual') {
      navigate('/user-dashboard');
    } else {
      navigate('/bank-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl text-gray-900 mb-4">Qeydiyyat</h1>
          <p className="text-xl text-gray-600">Rəqəmsal kredit sisteminə qoşulun</p>
        </div>

        {/* User Type Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl text-gray-900 mb-2">İstifadəçi Növü Seçin</h2>
              <p className="text-gray-600">Fərdi istifadəçi yoxsa bank?</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card 
                className={`p-8 cursor-pointer transition-all hover:shadow-lg ${
                  userType === 'individual' ? 'border-2 border-blue-600 bg-blue-50' : ''
                }`}
                onClick={() => setUserType('individual')}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                    userType === 'individual' ? 'bg-blue-600' : 'bg-gray-200'
                  }`}>
                    <User className={`size-8 ${userType === 'individual' ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-2">Fərdi İstifadəçi</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Kredit almaq və etibar balı əldə etmək istəyirəm
                  </p>
                  <ul className="text-sm text-gray-600 text-left space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="size-4 text-green-600" />
                      Rəqəmsal kimlik yaradın
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="size-4 text-green-600" />
                      Etibar balı əldə edin
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="size-4 text-green-600" />
                      Kredit müraciəti edin
                    </li>
                  </ul>
                </div>
              </Card>

              <Card 
                className={`p-8 cursor-pointer transition-all hover:shadow-lg ${
                  userType === 'bank' ? 'border-2 border-purple-600 bg-purple-50' : ''
                }`}
                onClick={() => setUserType('bank')}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                    userType === 'bank' ? 'bg-purple-600' : 'bg-gray-200'
                  }`}>
                    <Building2 className={`size-8 ${userType === 'bank' ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-2">Bank / Fintech</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Müştəri etibar məlumatlarına çıxış əldə etmək istəyirəm
                  </p>
                  <ul className="text-sm text-gray-600 text-left space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="size-4 text-green-600" />
                      Real vaxt sorğular
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="size-4 text-green-600" />
                      Analitika paneli
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="size-4 text-green-600" />
                      API inteqrasiyası
                    </li>
                  </ul>
                </div>
              </Card>
            </div>

            <div className="text-center">
              <Button 
                size="lg" 
                onClick={() => setStep(2)}
                className={userType === 'individual' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-600 hover:bg-purple-700'}
              >
                Davam Et
              </Button>
            </div>
          </div>
        )}

        {/* Personal Information */}
        {step === 2 && (
          <Card className="p-8">
            <div className="mb-6">
              <h2 className="text-2xl text-gray-900 mb-2">
                {userType === 'individual' ? 'Şəxsi Məlumatlar' : 'Şirkət Məlumatları'}
              </h2>
              <p className="text-gray-600">Məlumatlarınızı daxil edin</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fullName">
                    {userType === 'individual' ? 'Ad və Soyad' : 'Şirkət Adı'}
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={userType === 'individual' ? 'Vüqar Məmmədov' : 'Bank Respublika'}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Mobil Nömrə</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+994 50 123 45 67"
                    required
                  />
                </div>

                {userType === 'individual' && (
                  <div>
                    <Label htmlFor="fin">FİN Kod</Label>
                    <Input
                      id="fin"
                      type="text"
                      value={formData.fin}
                      onChange={(e) => setFormData({ ...formData, fin: e.target.value })}
                      placeholder="1234567"
                      maxLength={7}
                      required
                    />
                  </div>
                )}

                {userType === 'bank' && (
                  <>
                    <div>
                      <Label htmlFor="bankName">Bank Adı</Label>
                      <Input
                        id="bankName"
                        type="text"
                        value={formData.bankName}
                        onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                        placeholder="Kapital Bank"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="bankLicense">Lisenziya Nömrəsi</Label>
                      <Input
                        id="bankLicense"
                        type="text"
                        value={formData.bankLicense}
                        onChange={(e) => setFormData({ ...formData, bankLicense: e.target.value })}
                        placeholder="BNK-2024-001"
                        required
                      />
                    </div>
                  </>
                )}

                <div>
                  <Label htmlFor="password">Şifrə</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPassword">Şifrəni Təsdiqlə</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="terms"
                  checked={formData.acceptTerms}
                  onCheckedChange={(checked) => setFormData({ ...formData, acceptTerms: checked as boolean })}
                />
                <Label htmlFor="terms" className="text-sm cursor-pointer">
                  İstifadə şərtlərini və məxfilik siyasətini qəbul edirəm
                </Label>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => setStep(1)}>
                  Geri
                </Button>
                <Button 
                  type="submit" 
                  className={`flex-1 ${userType === 'individual' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-600 hover:bg-purple-700'}`}
                  disabled={!formData.acceptTerms}
                >
                  Davam Et
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Digital Identity Verification */}
        {step === 3 && userType === 'individual' && (
          <Card className="p-8">
            <div className="mb-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="size-8 text-blue-600" />
              </div>
              <h2 className="text-2xl text-gray-900 mb-2">Rəqəmsal Kimlik Təsdiqi</h2>
              <p className="text-gray-600">ASAN İmza və ya SİMA İmza ilə kimliyinizi təsdiqləyin</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className={`p-6 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                asanVerified ? 'border-green-600 bg-green-50' : 'border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <Shield className="size-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-lg text-gray-900">ASAN İmza</h3>
                      <p className="text-sm text-gray-600">Dövlət rəqəmsal imza xidməti</p>
                    </div>
                  </div>
                  {asanVerified ? (
                    <Badge className="bg-green-100 text-green-700 border-green-200">
                      <CheckCircle className="size-4 mr-1" />
                      Təsdiqləndi
                    </Badge>
                  ) : (
                    <Button onClick={handleAsanVerification}>
                      Təsdiqlə
                    </Button>
                  )}
                </div>
              </div>

              <div className="p-6 border-2 border-gray-200 rounded-lg opacity-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Shield className="size-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg text-gray-900">SİMA İmza</h3>
                      <p className="text-sm text-gray-600">Mobil rəqəmsal imza</p>
                    </div>
                  </div>
                  <Badge variant="outline">Tezliklə</Badge>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <AlertCircle className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="mb-1">Nə üçün kimlik təsdiqi lazımdır?</p>
                  <p className="text-blue-700">
                    Rəqəmsal kimlik təsdiqi sistemin təhlükəsizliyini təmin edir və bank tarixçəsi olmadan belə kredit imkanı yaradır.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="button" variant="outline" onClick={() => setStep(2)}>
                Geri
              </Button>
              <Button 
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                disabled={!asanVerified}
                onClick={handleSubmit}
              >
                Qeydiyyatı Tamamla
              </Button>
            </div>
          </Card>
        )}

        {/* Bank Registration Completion */}
        {step === 3 && userType === 'bank' && (
          <Card className="p-8">
            <div className="mb-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="size-8 text-purple-600" />
              </div>
              <h2 className="text-2xl text-gray-900 mb-2">Bank Qeydiyyatı</h2>
              <p className="text-gray-600">Lisenziya və şirkət məlumatlarınız yoxlanılacaq</p>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg text-gray-900 mb-4">Təqdim edilməli sənədlər:</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Bank lisenziyası
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Dövlət qeydiyyat sənədi
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Səlahiyyətli şəxsin vəsiqəsi
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-600" />
                  Şirkət möhürü nümunəsi
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <AlertCircle className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p>
                    Müraciətiniz 2-3 iş günü ərzində yoxlanılacaq və təsdiqlənəcək. 
                    Təsdiq olunduqdan sonra API açarlarınız və panel giriş məlumatları email ünvanınıza göndəriləcək.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="button" variant="outline" onClick={() => setStep(2)}>
                Geri
              </Button>
              <Button 
                className="flex-1 bg-purple-600 hover:bg-purple-700"
                onClick={handleSubmit}
              >
                Müraciəti Göndər
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* ASAN Signature Modal */}
      <Dialog open={showAsanModal} onOpenChange={setShowAsanModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>ASAN İmza Təsdiqi</DialogTitle>
          </DialogHeader>
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Shield className="size-8 text-blue-600" />
            </div>
            <p className="text-gray-600 mb-2">Kimlik təsdiqi gedir...</p>
            <p className="text-sm text-gray-500">ASAN İmza ilə bağlantı qurulur</p>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
