import { useState } from 'react';
import { projectId } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';
import { publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { AlertCircle, CheckCircle, DollarSign, Loader2, Info } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface LoanApplicationFormProps {
  profile: any;
  onSuccess: () => void;
}

export function LoanApplicationForm({ profile, onSuccess }: LoanApplicationFormProps) {
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [term, setTerm] = useState('12');

  const maxAmount = profile.maxLoanAmount || 0;
  const interestRate = profile.trustScore >= 75 ? 12 : profile.trustScore >= 50 ? 18 : 24;

  const calculateMonthlyPayment = () => {
    if (!amount || parseFloat(amount) === 0) return 0;
    const principal = parseFloat(amount);
    const monthlyRate = interestRate / 100 / 12;
    const months = parseInt(term);
    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return monthlyPayment;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!profile.digitalIdVerified) {
      toast.error('Kredit müraciəti üçün rəqəmsal identifikasiya tələb olunur');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Kredit məbləğini daxil edin');
      return;
    }

    if (parseFloat(amount) > maxAmount) {
      toast.error(`Maksimum kredit məbləği: ₼${maxAmount.toLocaleString()}`);
      return;
    }

    if (!purpose.trim()) {
      toast.error('Kredit məqsədini qeyd edin');
      return;
    }

    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error('Sessiya tapılmadı');
        return;
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/loan-application`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            amount: parseFloat(amount),
            purpose,
            term: parseInt(term),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Kredit müraciəti göndərilmədi');
        return;
      }

      if (data.status === 'approved') {
        toast.success('Təbriklər! Kredit müraciətiniz təsdiqləndi! 🎉');
      } else {
        toast.success('Kredit müraciətiniz qəbul edildi və yoxlanılır');
      }

      // Formu təmizlə
      setAmount('');
      setPurpose('');
      setTerm('12');

      onSuccess();

    } catch (error) {
      console.error('Kredit müraciəti xətası:', error);
      toast.error('Server xətası');
    } finally {
      setLoading(false);
    }
  };

  const monthlyPayment = calculateMonthlyPayment();
  const totalPayment = monthlyPayment * parseInt(term);
  const totalInterest = totalPayment - parseFloat(amount || '0');

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Status Alert */}
      {!profile.digitalIdVerified ? (
        <Card className="p-6 bg-orange-50 border-orange-200">
          <div className="flex gap-3">
            <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-orange-900 mb-1">Rəqəmsal İdentifikasiya Tələb Olunur</h4>
              <p className="text-sm text-orange-800">
                Kredit müraciəti göndərmək üçün əvvəlcə ASAN və ya SİMA İmza ilə identifikasiyanı tamamlayın.
              </p>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="p-6 bg-green-50 border-green-200">
          <div className="flex gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-green-900 mb-1">Kredit Müraciətinə Hazırsınız</h4>
              <p className="text-sm text-green-800">
                Rəqəmsal identifikasiyanız təsdiqlənmişdir. İndi kredit müraciəti edə bilərsiniz.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Loan Application Form */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Mikrokredit Müraciəti</h3>
            <p className="text-sm text-gray-600">
              Etibar balınıza uyğun kredit şərtləri
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="amount">Kredit Məbləği (₼)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="100"
              max={maxAmount}
              step="50"
              disabled={!profile.digitalIdVerified}
            />
            <p className="text-xs text-gray-500 mt-1">
              Maksimum: ₼{maxAmount.toLocaleString()} (Etibar balınıza görə)
            </p>
          </div>

          <div>
            <Label htmlFor="purpose">Kredit Məqsədi</Label>
            <Input
              id="purpose"
              placeholder="Məsələn: Ev təmiri, təhsil, biznes və s."
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              disabled={!profile.digitalIdVerified}
            />
          </div>

          <div>
            <Label htmlFor="term">Kredit Müddəti</Label>
            <select
              id="term"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              disabled={!profile.digitalIdVerified}
            >
              <option value="3">3 ay</option>
              <option value="6">6 ay</option>
              <option value="12">12 ay</option>
              <option value="18">18 ay</option>
              <option value="24">24 ay</option>
              <option value="36">36 ay</option>
            </select>
          </div>

          {/* Kalkulyasiya */}
          {amount && parseFloat(amount) > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2 text-blue-900 font-semibold mb-3">
                <Info className="w-5 h-5" />
                Kredit Şərtləri
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-blue-700">İllik Faiz Dərəcəsi</div>
                  <div className="text-lg font-bold text-blue-900">{interestRate}%</div>
                </div>
                <div>
                  <div className="text-xs text-blue-700">Aylıq Ödəniş</div>
                  <div className="text-lg font-bold text-blue-900">₼{monthlyPayment.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-blue-700">Ümumi Faiz</div>
                  <div className="text-lg font-bold text-blue-900">₼{totalInterest.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-blue-700">Ümumi Ödəniş</div>
                  <div className="text-lg font-bold text-blue-900">₼{totalPayment.toFixed(2)}</div>
                </div>
              </div>
            </div>
          )}

          <Button
            type="submit"
            disabled={!profile.digitalIdVerified || loading}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Göndərilir...
              </>
            ) : (
              'Kredit Müraciəti Göndər'
            )}
          </Button>
        </form>
      </Card>

      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-4 bg-purple-50 border-purple-200">
          <h4 className="font-semibold text-purple-900 mb-2">⚡ Sürətli Təsdiq</h4>
          <p className="text-sm text-purple-800">
            Etibar balı 50+ olarsa, müraciətiniz avtomatik təsdiqlənir
          </p>
        </Card>
        <Card className="p-4 bg-green-50 border-green-200">
          <h4 className="font-semibold text-green-900 mb-2">💰 Aşağı Faiz</h4>
          <p className="text-sm text-green-800">
            Yüksək etibar balı ilə 12%-dən başlayan faiz dərəcəsi
          </p>
        </Card>
      </div>

      {/* Etibar Balı Artırma */}
      {profile.trustScore < 75 && (
        <Card className="p-6 bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <h4 className="font-bold mb-3">🚀 Etibar Balınızı Artırın</h4>
          <p className="text-sm mb-4 opacity-90">
            Daha çox məlumat təqdim edərək etibar balınızı artırın və daha yaxşı kredit şərtləri əldə edin:
          </p>
          <ul className="text-sm space-y-2 opacity-90">
            <li>✓ Mobil operator məlumatları əlavə edin</li>
            <li>✓ Kommunal ödənişlərinizi qeyd edin</li>
            <li>✓ ASAN xidmətlərindən istifadə edin</li>
            <li>✓ Sosial və maliyyə məlumatlarını tamamlayın</li>
          </ul>
        </Card>
      )}
    </div>
  );
}
