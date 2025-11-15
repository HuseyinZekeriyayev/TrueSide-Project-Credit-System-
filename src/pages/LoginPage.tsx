import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { User, Building2, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'individual' | 'bank'>('individual');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'individual') {
      navigate('/user-dashboard');
    } else {
      navigate('/bank-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl text-gray-900 mb-4">Giriş</h1>
          <p className="text-xl text-gray-600">Hesabınıza daxil olun</p>
        </div>

        <Card className="p-8">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'individual' | 'bank')} className="mb-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="individual" className="gap-2">
                <User className="size-4" />
                Fərdi
              </TabsTrigger>
              <TabsTrigger value="bank" className="gap-2">
                <Building2 className="size-4" />
                Bank
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Şifrə</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="rounded" />
                Məni xatırla
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                Şifrəni unutmusunuz?
              </a>
            </div>

            <Button 
              type="submit" 
              className={`w-full ${activeTab === 'individual' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-600 hover:bg-purple-700'}`}
            >
              Giriş Et
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Hesabınız yoxdur?{' '}
              <Link to="/register" className="text-blue-600 hover:text-blue-700">
                Qeydiyyatdan keçin
              </Link>
            </p>
          </div>
        </Card>

        {activeTab === 'individual' && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Demo Hesab:</strong><br />
              Email: demo@user.com<br />
              Şifrə: demo123
            </p>
          </div>
        )}

        {activeTab === 'bank' && (
          <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-sm text-purple-900">
              <strong>Demo Bank Hesabı:</strong><br />
              Email: demo@bank.com<br />
              Şifrə: bank123
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
