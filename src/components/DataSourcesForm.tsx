import { useState } from 'react';
import { projectId } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';
import { publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Smartphone, Home, Building, Users, Loader2, TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface DataSourcesFormProps {
  profile: any;
  onUpdateComplete: () => void;
}

export function DataSourcesForm({ profile, onUpdateComplete }: DataSourcesFormProps) {
  const [loading, setLoading] = useState(false);
  
  // Mobil operator
  const [activeMonths, setActiveMonths] = useState('24');
  const [avgRecharge, setAvgRecharge] = useState('30');
  const [rechargeFreq, setRechargeFreq] = useState('10');
  const [balanceConsistency, setBalanceConsistency] = useState('80');

  // Kommunal
  const [onTimePayments, setOnTimePayments] = useState('20');
  const [totalPayments, setTotalPayments] = useState('24');
  const [avgDelay, setAvgDelay] = useState('0');

  // Dövlət
  const [taxCompliance, setTaxCompliance] = useState(true);
  const [fines, setFines] = useState('0');
  const [asanUsage, setAsanUsage] = useState('15');

  // Sosial
  const [stableEmployment, setStableEmployment] = useState(true);
  const [communityTrust, setCommunityTrust] = useState('75');
  const [references, setReferences] = useState('3');

  // Maliyyə
  const [previousLoans, setPreviousLoans] = useState('2');
  const [repaymentRate, setRepaymentRate] = useState('95');
  const [bankAccountAge, setBankAccountAge] = useState('48');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error('Sessiya tapılmadı');
        return;
      }

      const dataSources = {
        mobile: {
          activeMonths: parseInt(activeMonths),
          avgRechargeAmount: parseFloat(avgRecharge),
          rechargeFrequency: parseInt(rechargeFreq),
          balanceConsistency: parseFloat(balanceConsistency),
        },
        utilities: {
          onTimePayments: parseInt(onTimePayments),
          totalPayments: parseInt(totalPayments),
          averageDelay: parseFloat(avgDelay),
        },
        government: {
          taxCompliance,
          fines: parseInt(fines),
          asanUsageFrequency: parseInt(asanUsage),
        },
        social: {
          stableEmployment,
          communityTrust: parseFloat(communityTrust),
          references: parseInt(references),
        },
        financial: {
          previousLoans: parseInt(previousLoans),
          repaymentRate: parseFloat(repaymentRate),
          bankAccountAge: parseInt(bankAccountAge),
        },
      };

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/add-data-sources`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({ dataSources }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Məlumat əlavə edilmədi');
        return;
      }

      toast.success(`Etibar balınız yeniləndi: ${data.trustScore} 🎉`);
      onUpdateComplete();

    } catch (error) {
      console.error('Məlumat əlavə etmə xətası:', error);
      toast.error('Server xətası');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Alternativ Məlumat Analizi</h3>
            <p className="text-sm text-gray-600">
              Aşağıdakı məlumatları təqdim edərək etibar balınızı artırın. Bütün məlumatlar təhlükəsiz şəkildə saxlanılır və yalnız kredit qiymətləndirməsi üçün istifadə olunur.
            </p>
          </div>
        </div>
      </Card>

      <form onSubmit={handleSubmit}>
        <Tabs defaultValue="mobile" className="mb-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="mobile">
              <Smartphone className="w-4 h-4 mr-1" />
              Mobil
            </TabsTrigger>
            <TabsTrigger value="utilities">
              <Home className="w-4 h-4 mr-1" />
              Kommunal
            </TabsTrigger>
            <TabsTrigger value="government">
              <Building className="w-4 h-4 mr-1" />
              Dövlət
            </TabsTrigger>
            <TabsTrigger value="social">
              <Users className="w-4 h-4 mr-1" />
              Sosial
            </TabsTrigger>
            <TabsTrigger value="financial">
              Maliyyə
            </TabsTrigger>
          </TabsList>

          {/* Mobil Operator */}
          <TabsContent value="mobile">
            <Card className="p-6">
              <h4 className="font-bold text-gray-900 mb-4">Mobil Operator Məlumatları</h4>
              <p className="text-sm text-gray-600 mb-6">
                Azercell, Bakcell və ya Nar operator məlumatlarınız
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="active-months">Nömrə Aktivlik Müddəti (ay)</Label>
                  <Input
                    id="active-months"
                    type="number"
                    value={activeMonths}
                    onChange={(e) => setActiveMonths(e.target.value)}
                    min="0"
                    max="120"
                  />
                  <p className="text-xs text-gray-500 mt-1">Nömrəniz neçə aydır aktivdir?</p>
                </div>
                <div>
                  <Label htmlFor="avg-recharge">Orta Balans Doldurma (₼)</Label>
                  <Input
                    id="avg-recharge"
                    type="number"
                    value={avgRecharge}
                    onChange={(e) => setAvgRecharge(e.target.value)}
                    min="0"
                    step="0.01"
                  />
                  <p className="text-xs text-gray-500 mt-1">Aylıq orta balans doldurma məbləği</p>
                </div>
                <div>
                  <Label htmlFor="recharge-freq">Doldurma Tezliyi (ay/dəfə)</Label>
                  <Input
                    id="recharge-freq"
                    type="number"
                    value={rechargeFreq}
                    onChange={(e) => setRechargeFreq(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Ayda neçə dəfə balans doldurursunuz?</p>
                </div>
                <div>
                  <Label htmlFor="balance-consistency">Balans Sabitliyi (%)</Label>
                  <Input
                    id="balance-consistency"
                    type="number"
                    value={balanceConsistency}
                    onChange={(e) => setBalanceConsistency(e.target.value)}
                    min="0"
                    max="100"
                  />
                  <p className="text-xs text-gray-500 mt-1">Balansınız nə qədər sabitdir?</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Kommunal Ödənişlər */}
          <TabsContent value="utilities">
            <Card className="p-6">
              <h4 className="font-bold text-gray-900 mb-4">Kommunal Ödənişlər</h4>
              <p className="text-sm text-gray-600 mb-6">
                Elektrik, qaz, su, internet və s. ödənişləriniz
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ontime-payments">Vaxtında Ödənişlər (ədəd)</Label>
                  <Input
                    id="ontime-payments"
                    type="number"
                    value={onTimePayments}
                    onChange={(e) => setOnTimePayments(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Son 24 ayda vaxtında ödədiyiniz ödənişlər</p>
                </div>
                <div>
                  <Label htmlFor="total-payments">Ümumi Ödənişlər (ədəd)</Label>
                  <Input
                    id="total-payments"
                    type="number"
                    value={totalPayments}
                    onChange={(e) => setTotalPayments(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Son 24 ayda ümumi ödəniş sayı</p>
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="avg-delay">Orta Gecikdirmə (gün)</Label>
                  <Input
                    id="avg-delay"
                    type="number"
                    value={avgDelay}
                    onChange={(e) => setAvgDelay(e.target.value)}
                    min="0"
                    step="0.1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Ödənişlərdə orta gecikdirmə müddəti</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Dövlət Xidmətləri */}
          <TabsContent value="government">
            <Card className="p-6">
              <h4 className="font-bold text-gray-900 mb-4">Dövlət Xidmətləri</h4>
              <p className="text-sm text-gray-600 mb-6">
                Vergi, DYP, ASAN xidmətləri məlumatları
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="tax-compliance"
                    checked={taxCompliance}
                    onChange={(e) => setTaxCompliance(e.target.checked)}
                    className="w-5 h-5"
                  />
                  <Label htmlFor="tax-compliance" className="cursor-pointer">
                    Vergi ödənişlərim müntəzəmdir
                  </Label>
                </div>
                <div>
                  <Label htmlFor="fines">Cərimələr (ədəd)</Label>
                  <Input
                    id="fines"
                    type="number"
                    value={fines}
                    onChange={(e) => setFines(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Son 12 ayda aldığınız cərimələr</p>
                </div>
                <div>
                  <Label htmlFor="asan-usage">ASAN Xidmət İstifadəsi (dəfə)</Label>
                  <Input
                    id="asan-usage"
                    type="number"
                    value={asanUsage}
                    onChange={(e) => setAsanUsage(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Son 12 ayda ASAN portalına daxil olma sayı</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Sosial Göstəricilər */}
          <TabsContent value="social">
            <Card className="p-6">
              <h4 className="font-bold text-gray-900 mb-4">Sosial Göstəricilər</h4>
              <p className="text-sm text-gray-600 mb-6">
                İş və icma məlumatlarınız
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="stable-employment"
                    checked={stableEmployment}
                    onChange={(e) => setStableEmployment(e.target.checked)}
                    className="w-5 h-5"
                  />
                  <Label htmlFor="stable-employment" className="cursor-pointer">
                    Sabit işim var (minimum 6 ay)
                  </Label>
                </div>
                <div>
                  <Label htmlFor="community-trust">İcma Etimadı (%)</Label>
                  <Input
                    id="community-trust"
                    type="number"
                    value={communityTrust}
                    onChange={(e) => setCommunityTrust(e.target.value)}
                    min="0"
                    max="100"
                  />
                  <p className="text-xs text-gray-500 mt-1">Qonşular və tanışlar arasında etibarlılıq</p>
                </div>
                <div>
                  <Label htmlFor="references">Referanslar (ədəd)</Label>
                  <Input
                    id="references"
                    type="number"
                    value={references}
                    onChange={(e) => setReferences(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Təqdim edə biləcəyiniz referans sayı</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Maliyyə Tarixçəsi */}
          <TabsContent value="financial">
            <Card className="p-6">
              <h4 className="font-bold text-gray-900 mb-4">Maliyyə Tarixçəsi</h4>
              <p className="text-sm text-gray-600 mb-6">
                Əvvəlki kredit və bank hesabı məlumatları
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="previous-loans">Əvvəlki Kreditlər (ədəd)</Label>
                  <Input
                    id="previous-loans"
                    type="number"
                    value={previousLoans}
                    onChange={(e) => setPreviousLoans(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">İndiyə qədər aldığınız kredit sayı</p>
                </div>
                <div>
                  <Label htmlFor="repayment-rate">Geri Ödəmə Nisbəti (%)</Label>
                  <Input
                    id="repayment-rate"
                    type="number"
                    value={repaymentRate}
                    onChange={(e) => setRepaymentRate(e.target.value)}
                    min="0"
                    max="100"
                  />
                  <p className="text-xs text-gray-500 mt-1">Vaxtında geri ödənilən kredit faizi</p>
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="bank-account-age">Bank Hesabı Yaşı (ay)</Label>
                  <Input
                    id="bank-account-age"
                    type="number"
                    value={bankAccountAge}
                    onChange={(e) => setBankAccountAge(e.target.value)}
                    min="0"
                  />
                  <p className="text-xs text-gray-500 mt-1">Ən köhnə bank hesabınız neçə aydır açıqdır?</p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex gap-4">
          <Button type="submit" disabled={loading} className="flex-1">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Hesablanır...
              </>
            ) : (
              'Məlumatları Təsdiqlə və Balı Yenilə'
            )}
          </Button>
        </div>
      </form>

      <Card className="p-6 mt-6 bg-blue-50 border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">📊 Bal Hesablama Metodologiyası</h4>
        <ul className="space-y-1 text-sm text-blue-800">
          <li>• Mobil operator məlumatları: 25 bal</li>
          <li>• Kommunal ödənişlər: 20 bal</li>
          <li>• Dövlət xidmətləri: 20 bal</li>
          <li>• Sosial göstəricilər: 15 bal</li>
          <li>• Maliyyə tarixçəsi: 20 bal</li>
        </ul>
      </Card>
    </div>
  );
}
