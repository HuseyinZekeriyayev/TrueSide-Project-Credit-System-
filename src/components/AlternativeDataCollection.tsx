import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Database, ArrowLeft, Smartphone, Home, Building2, TrendingUp, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';

interface AlternativeDataCollectionProps {
  user: any;
}

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function AlternativeDataCollection({ user }: AlternativeDataCollectionProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [calculated, setCalculated] = useState(false);
  const [trustScore, setTrustScore] = useState<number | null>(null);
  const [riskLevel, setRiskLevel] = useState<string>('');

  const [formData, setFormData] = useState({
    // Mobile operator data
    mobileOperator: '',
    mobileActiveMonths: '',
    mobilePaymentRegularity: '',
    
    // Utility payments
    utilityDebt: '',
    averageMonthlyUtility: '',
    
    // Tax and government
    taxCompliant: false,
    noFines: false,
    
    // Employment
    employmentStatus: '',
    monthlyIncome: '',
    employmentVerified: false,
    
    // Social
    socialMediaVerified: false,
    
    // Previous credit history (optional)
    previousLoansCount: '',
    repaymentRate: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/submit-alternative-data`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Məlumat göndərilmədi');
      }

      toast.success('Etibar balınız hesablandı!');
      setTrustScore(data.trustScore);
      setRiskLevel(data.riskLevel);
      setCalculated(true);

      // Redirect to dashboard after 3 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    } catch (error: any) {
      console.error('Submit data error:', error);
      toast.error(error.message || 'Məlumat göndərilmədi');
    } finally {
      setLoading(false);
    }
  };

  if (calculated && trustScore !== null) {
    const getTrustScoreColor = (score: number) => {
      if (score >= 71) return 'text-green-600 bg-green-50 border-green-200';
      if (score >= 41) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      return 'text-red-600 bg-red-50 border-red-200';
    };

    const getTrustScoreLabel = (score: number) => {
      if (score >= 71) return 'Yüksək Etibar';
      if (score >= 41) return 'Orta Etibar';
      return 'Aşağı Etibar';
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <Card className={`w-full max-w-md text-center border-2 ${getTrustScoreColor(trustScore)}`}>
          <CardContent className="py-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Etibar Balınız Hesablandı!</h2>
            
            <div className="text-7xl font-bold my-6">{trustScore}</div>
            
            <p className="font-bold text-xl mb-2">{getTrustScoreLabel(trustScore)}</p>
            <p className="text-gray-600 mb-6">
              Risk səviyyəsi: {riskLevel === 'low' ? 'Aşağı' : riskLevel === 'medium' ? 'Orta' : 'Yüksək'}
            </p>
            
            <p className="text-sm text-gray-500">
              Dashboard-a yönləndirilirsiniz...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="container mx-auto max-w-4xl py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Geriyə
          </Button>
        </Link>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Database className="w-7 h-7 text-indigo-600" />
              </div>
              <div>
                <CardTitle>Alternativ Məlumat Toplama</CardTitle>
                <CardDescription>Etibar balınızı hesablamaq üçün məlumatları paylaşın</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-indigo-900 mb-2">Məlumatlarınız təhlükəsizdir</h4>
              <p className="text-sm text-indigo-700">
                Bütün məlumatlar şifrələnmiş formada saxlanılır və yalnız etibar balının 
                hesablanması üçün istifadə olunur.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Mobile Operator Data */}
              <div className="border-b pb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Smartphone className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-gray-900">Mobil Operator Məlumatları</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="mobileOperator">Mobil operator</Label>
                    <Select
                      value={formData.mobileOperator}
                      onValueChange={(value) => setFormData({ ...formData, mobileOperator: value })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Seçin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="azercell">Azercell</SelectItem>
                        <SelectItem value="bakcell">Bakcell</SelectItem>
                        <SelectItem value="nar">Nar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="mobileActiveMonths">Aktiv müddət (ay)</Label>
                    <Input
                      id="mobileActiveMonths"
                      type="number"
                      placeholder="24"
                      value={formData.mobileActiveMonths}
                      onChange={(e) => setFormData({ ...formData, mobileActiveMonths: e.target.value })}
                      className="mt-1"
                      min="0"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="mobilePaymentRegularity">Ödəniş qaydası</Label>
                    <Select
                      value={formData.mobilePaymentRegularity}
                      onValueChange={(value) => setFormData({ ...formData, mobilePaymentRegularity: value })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Seçin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Əla (vaxtında)</SelectItem>
                        <SelectItem value="good">Yaxşı (1-2 gün gecikmə)</SelectItem>
                        <SelectItem value="fair">Orta (3-5 gün gecikmə)</SelectItem>
                        <SelectItem value="poor">Zəif (çox gecikmə)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Utility Payments */}
              <div className="border-b pb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Home className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-gray-900">Kommunal Ödənişlər</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="utilityDebt">Cari borc (₼)</Label>
                    <Input
                      id="utilityDebt"
                      type="number"
                      placeholder="0"
                      value={formData.utilityDebt}
                      onChange={(e) => setFormData({ ...formData, utilityDebt: e.target.value })}
                      className="mt-1"
                      min="0"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="averageMonthlyUtility">Orta aylıq ödəniş (₼)</Label>
                    <Input
                      id="averageMonthlyUtility"
                      type="number"
                      placeholder="50"
                      value={formData.averageMonthlyUtility}
                      onChange={(e) => setFormData({ ...formData, averageMonthlyUtility: e.target.value })}
                      className="mt-1"
                      min="0"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Tax and Government */}
              <div className="border-b pb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="w-5 h-5 text-purple-600" />
                  <h3 className="font-bold text-gray-900">Vergi və Dövlət Məlumatları</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="taxCompliant"
                      checked={formData.taxCompliant}
                      onCheckedChange={(checked) => setFormData({ ...formData, taxCompliant: checked as boolean })}
                    />
                    <Label htmlFor="taxCompliant" className="cursor-pointer">
                      Vergi ödənişlərim qaydadadır
                    </Label>
                  </div>

                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="noFines"
                      checked={formData.noFines}
                      onCheckedChange={(checked) => setFormData({ ...formData, noFines: checked as boolean })}
                    />
                    <Label htmlFor="noFines" className="cursor-pointer">
                      DYP cərimələrim yoxdur
                    </Label>
                  </div>
                </div>
              </div>

              {/* Employment */}
              <div className="border-b pb-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                  <h3 className="font-bold text-gray-900">Məşğulluq Məlumatları</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <Label htmlFor="employmentStatus">Məşğulluq statusu</Label>
                    <Select
                      value={formData.employmentStatus}
                      onValueChange={(value) => setFormData({ ...formData, employmentStatus: value })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Seçin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="employed">Işləyirəm (tam ştatlı)</SelectItem>
                        <SelectItem value="self_employed">Fərdi sahibkar</SelectItem>
                        <SelectItem value="part_time">Part-time işləyirəm</SelectItem>
                        <SelectItem value="unemployed">İşsizəm</SelectItem>
                        <SelectItem value="student">Tələbəyəm</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="monthlyIncome">Aylıq gəlir (₼)</Label>
                    <Input
                      id="monthlyIncome"
                      type="number"
                      placeholder="500"
                      value={formData.monthlyIncome}
                      onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                      className="mt-1"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox
                    id="employmentVerified"
                    checked={formData.employmentVerified}
                    onCheckedChange={(checked) => setFormData({ ...formData, employmentVerified: checked as boolean })}
                  />
                  <Label htmlFor="employmentVerified" className="cursor-pointer">
                    İş yerimi təsdiq edirəm (iş müqaviləsi və ya arayış var)
                  </Label>
                </div>
              </div>

              {/* Social Media */}
              <div className="border-b pb-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-gray-900">Sosial Məlumatlar</h3>
                </div>
                
                <div className="flex items-center gap-3">
                  <Checkbox
                    id="socialMediaVerified"
                    checked={formData.socialMediaVerified}
                    onCheckedChange={(checked) => setFormData({ ...formData, socialMediaVerified: checked as boolean })}
                  />
                  <Label htmlFor="socialMediaVerified" className="cursor-pointer">
                    Sosial şəbəkə hesablarımı təsdiq edirəm
                  </Label>
                </div>
              </div>

              {/* Previous Credit History (Optional) */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-bold text-gray-900">Kredit Tarixçəsi (İxtiyari)</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="previousLoansCount">Əvvəlki kreditlərin sayı</Label>
                    <Input
                      id="previousLoansCount"
                      type="number"
                      placeholder="0"
                      value={formData.previousLoansCount}
                      onChange={(e) => setFormData({ ...formData, previousLoansCount: e.target.value })}
                      className="mt-1"
                      min="0"
                    />
                  </div>

                  <div>
                    <Label htmlFor="repaymentRate">Ödəmə nisbəti (%)</Label>
                    <Input
                      id="repaymentRate"
                      type="number"
                      placeholder="100"
                      value={formData.repaymentRate}
                      onChange={(e) => setFormData({ ...formData, repaymentRate: e.target.value })}
                      className="mt-1"
                      min="0"
                      max="100"
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Hesablanır...
                  </>
                ) : (
                  'Etibar balını hesabla'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
