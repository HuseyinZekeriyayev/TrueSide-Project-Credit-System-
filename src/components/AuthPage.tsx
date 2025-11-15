import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, Shield, Building2, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface AuthPageProps {
  onBack: () => void;
}

export function AuthPage({ onBack }: AuthPageProps) {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'customer' | 'bank'>('customer');

  // Giriş forması
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Qeydiyyat forması
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [idNumber, setIdNumber] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) {
        toast.error('Giriş xətası: ' + error.message);
        return;
      }

      if (data.session) {
        toast.success('Uğurla daxil oldunuz!');
        // App.tsx avtomatik istifadəçini yönləndirəcək
      }
    } catch (error) {
      console.error('Giriş zamanı xəta:', error);
      toast.error('Gözlənilməz xəta baş verdi');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !phone || !idNumber || !signupEmail || !signupPassword) {
      toast.error('Bütün sahələr doldurulmalıdır');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            email: signupEmail,
            password: signupPassword,
            fullName,
            phone,
            idNumber,
            userType: activeTab,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Qeydiyyat xətası');
        return;
      }

      toast.success('Qeydiyyat uğurla tamamlandı! İndi daxil ola bilərsiniz.');
      
      // Avtomatik giriş
      const { error } = await supabase.auth.signInWithPassword({
        email: signupEmail,
        password: signupPassword,
      });

      if (error) {
        toast.error('Avtomatik giriş uğursuz oldu. Zəhmət olmasa manual daxil olun.');
      }

    } catch (error) {
      console.error('Qeydiyyat zamanı xəta:', error);
      toast.error('Server xətası');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={onBack} className="mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Geri
        </Button>

        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">TrustScore</h2>
              <p className="text-gray-600 text-sm">Rəqəmsal Mikrokredit Sistemi</p>
            </div>

            {/* İstifadəçi Növü Seçimi */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => setActiveTab('customer')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  activeTab === 'customer'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <User className={`w-6 h-6 mx-auto mb-2 ${activeTab === 'customer' ? 'text-blue-600' : 'text-gray-400'}`} />
                <div className={`text-sm font-semibold ${activeTab === 'customer' ? 'text-blue-600' : 'text-gray-600'}`}>
                  İstifadəçi
                </div>
              </button>
              <button
                onClick={() => setActiveTab('bank')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  activeTab === 'bank'
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Building2 className={`w-6 h-6 mx-auto mb-2 ${activeTab === 'bank' ? 'text-purple-600' : 'text-gray-400'}`} />
                <div className={`text-sm font-semibold ${activeTab === 'bank' ? 'text-purple-600' : 'text-gray-600'}`}>
                  Bank/Fintech
                </div>
              </button>
            </div>

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Giriş</TabsTrigger>
                <TabsTrigger value="signup">Qeydiyyat</TabsTrigger>
              </TabsList>

              {/* Giriş */}
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="email@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="login-password">Şifrə</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Yüklənir...' : 'Daxil Ol'}
                  </Button>
                </form>
              </TabsContent>

              {/* Qeydiyyat */}
              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <Label htmlFor="fullname">Ad və Soyad</Label>
                    <Input
                      id="fullname"
                      placeholder="Adınız Soyadınız"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Mobil Nömrə</Label>
                    <Input
                      id="phone"
                      placeholder="+994xxxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="idnumber">
                      {activeTab === 'bank' ? 'VÖEN' : 'Şəxsiyyət Vəsiqəsi Nömrəsi'}
                    </Label>
                    <Input
                      id="idnumber"
                      placeholder={activeTab === 'bank' ? '1234567890' : 'AZE1234567'}
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="email@example.com"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-password">Şifrə</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Qeydiyyat edilir...' : 'Qeydiyyatdan Keç'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {activeTab === 'customer' && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-blue-800">
                  💡 <strong>Məsləhət:</strong> Qeydiyyatdan sonra ASAN İmza ilə identifikasiya edərək etibar balınızı artırın.
                </p>
              </div>
            )}
          </div>

          {/* Demo hesablar */}
          <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
            <div className="text-sm text-gray-600 mb-2 font-semibold">🧪 Demo Hesablar</div>
            <div className="text-xs text-gray-500 space-y-1">
              <div><strong>İstifadəçi:</strong> user@demo.com / demo123</div>
              <div><strong>Bank:</strong> bank@demo.com / demo123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
