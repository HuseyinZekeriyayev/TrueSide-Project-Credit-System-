import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, CheckCircle, ArrowLeft, FileText, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';

interface DigitalIdentityVerificationProps {
  user: any;
}

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function DigitalIdentityVerification({ user }: DigitalIdentityVerificationProps) {
  const navigate = useNavigate();
  const [verificationType, setVerificationType] = useState<'asan' | 'sima'>('asan');
  const [formData, setFormData] = useState({
    documentNumber: '',
    documentSeries: '',
    documentIssueDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/verify-identity`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            verificationType,
            ...formData,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Təsdiqləmə uğursuz oldu');
      }

      toast.success('Kimlik uğurla təsdiqləndi!');
      setVerified(true);

      // Redirect to next step after 2 seconds
      setTimeout(() => {
        navigate('/data-collection');
      }, 2000);
    } catch (error: any) {
      console.error('Verification error:', error);
      toast.error(error.message || 'Təsdiqləmə zamanı xəta baş verdi');
    } finally {
      setLoading(false);
    }
  };

  if (verified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="py-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Təbriklər!</h2>
            <p className="text-gray-600 mb-4">
              Rəqəmsal kimliyiniz uğurla təsdiqləndi.
            </p>
            <p className="text-sm text-gray-500">
              Növbəti addıma yönləndirilirsiniz...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="container mx-auto max-w-3xl py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Geriyə
          </Button>
        </Link>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Shield className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <CardTitle>Rəqəmsal İdentifikasiya</CardTitle>
                <CardDescription>ASAN və ya SİMA İmza ilə kimliyinizi təsdiqləyin</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-blue-900 mb-2">Nə üçün lazımdır?</h4>
              <p className="text-sm text-blue-700">
                Rəqəmsal identifikasiya sizin etibarlı şəxs olduğunuzu təsdiq edir və 
                bütün bank əməliyyatlarınızda istifadə oluna bilər. Bu, etibar balınızın 
                hesablanması üçün ilk və ən vacib addımdır.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label className="mb-3 block">Təsdiqləmə növünü seçin</Label>
                <RadioGroup
                  value={verificationType}
                  onValueChange={(value: 'asan' | 'sima') => setVerificationType(value)}
                  className="grid grid-cols-2 gap-4"
                >
                  <div>
                    <RadioGroupItem value="asan" id="asan" className="peer sr-only" />
                    <Label
                      htmlFor="asan"
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-6 hover:bg-gray-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 cursor-pointer"
                    >
                      <Shield className="w-10 h-10 text-blue-600 mb-2" />
                      <span className="font-bold">ASAN İmza</span>
                      <span className="text-xs text-gray-500 mt-1">Mobil tətbiq</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="sima" id="sima" className="peer sr-only" />
                    <Label
                      htmlFor="sima"
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-6 hover:bg-gray-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 cursor-pointer"
                    >
                      <Shield className="w-10 h-10 text-indigo-600 mb-2" />
                      <span className="font-bold">SİMA İmza</span>
                      <span className="text-xs text-gray-500 mt-1">Elektron imza</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="documentSeries">Şəxsiyyət vəsiqəsi seriyası</Label>
                  <div className="relative mt-1">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="documentSeries"
                      placeholder="AZE"
                      value={formData.documentSeries}
                      onChange={(e) => setFormData({ ...formData, documentSeries: e.target.value.toUpperCase() })}
                      className="pl-10"
                      maxLength={3}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="documentNumber">Şəxsiyyət vəsiqəsi nömrəsi</Label>
                  <div className="relative mt-1">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="documentNumber"
                      placeholder="1234567"
                      value={formData.documentNumber}
                      onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="documentIssueDate">Verilmə tarixi</Label>
                <div className="relative mt-1">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="documentIssueDate"
                    type="date"
                    value={formData.documentIssueDate}
                    onChange={(e) => setFormData({ ...formData, documentIssueDate: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Qeyd:</strong> Bu demo sistemdir. Real sistemdə {verificationType === 'asan' ? 'ASAN' : 'SİMA'} İmza 
                  mobil tətbiqi ilə təsdiqləmə aparılacaq.
                </p>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Təsdiq edilir...' : 'Kimliyimi təsdiqlə'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="py-6 text-center">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Təhlükəsiz</p>
              <p className="text-xs text-gray-600 mt-1">256-bit şifrələmə</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-6 text-center">
              <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Sürətli</p>
              <p className="text-xs text-gray-600 mt-1">1-2 dəqiqə ərzində</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-6 text-center">
              <CheckCircle className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Etibarlı</p>
              <p className="text-xs text-gray-600 mt-1">Dövlət təminatı</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
