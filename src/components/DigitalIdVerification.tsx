import { useState } from 'react';
import { projectId } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';
import { publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { CheckCircle, Shield, FileCheck, Loader2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface DigitalIdVerificationProps {
  profile: any;
  onVerificationComplete: () => void;
}

export function DigitalIdVerification({ profile, onVerificationComplete }: DigitalIdVerificationProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [verificationType, setVerificationType] = useState<'ASAN' | 'SIMA' | null>(null);
  const [pinCode, setPinCode] = useState('');

  const handleVerification = async () => {
    if (!verificationType) {
      toast.error('İmza növünü seçin');
      return;
    }

    if (!pinCode || pinCode.length < 4) {
      toast.error('PIN kod daxil edin');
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
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/verify-digital-id`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            verificationType,
            documentData: {
              idNumber: profile.idNumber,
              pinCode,
              timestamp: new Date().toISOString(),
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Təsdiqləmə uğursuz oldu');
        return;
      }

      toast.success('Rəqəmsal identifikasiya uğurla təsdiqləndi! 🎉');
      setStep(3);
      setTimeout(() => {
        onVerificationComplete();
      }, 2000);

    } catch (error) {
      console.error('Təsdiqləmə xətası:', error);
      toast.error('Server xətası');
    } finally {
      setLoading(false);
    }
  };

  if (profile.digitalIdVerified) {
    return (
      <Card className="p-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Rəqəmsal İD Təsdiqləndi</h3>
          <p className="text-gray-600 mb-4">
            {profile.verificationType} İmza ilə təsdiqlənmişdir
          </p>
          <div className="inline-block px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-sm text-green-800">
              Təsdiq tarixi: {new Date(profile.updatedAt).toLocaleDateString('az-AZ')}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
            {step > 1 ? <CheckCircle className="w-5 h-5" /> : '1'}
          </div>
          <span className="text-sm font-semibold">İmza Seçimi</span>
        </div>
        <div className={`w-12 h-0.5 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
        <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
            {step > 2 ? <CheckCircle className="w-5 h-5" /> : '2'}
          </div>
          <span className="text-sm font-semibold">Təsdiqləmə</span>
        </div>
        <div className={`w-12 h-0.5 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
        <div className={`flex items-center gap-2 ${step >= 3 ? 'text-green-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
            {step >= 3 ? <CheckCircle className="w-5 h-5" /> : '3'}
          </div>
          <span className="text-sm font-semibold">Tamamlandı</span>
        </div>
      </div>

      {/* Step 1: İmza Seçimi */}
      {step === 1 && (
        <Card className="p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Rəqəmsal İmza Seçimi</h3>
          <p className="text-gray-600 mb-6">
            Kimliyinizi təsdiqləmək üçün ASAN İmza və ya SİMA İmza seçin
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setVerificationType('ASAN')}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                verificationType === 'ASAN'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Shield className={`w-12 h-12 mb-3 ${verificationType === 'ASAN' ? 'text-blue-600' : 'text-gray-400'}`} />
              <div className="font-bold text-gray-900 mb-1">ASAN İmza</div>
              <div className="text-sm text-gray-600">
                ASAN Login vasitəsilə təsdiqləmə
              </div>
            </button>

            <button
              onClick={() => setVerificationType('SIMA')}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                verificationType === 'SIMA'
                  ? 'border-purple-600 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FileCheck className={`w-12 h-12 mb-3 ${verificationType === 'SIMA' ? 'text-purple-600' : 'text-gray-400'}`} />
              <div className="font-bold text-gray-900 mb-1">SİMA İmza</div>
              <div className="text-sm text-gray-600">
                Mobil İmza vasitəsilə təsdiqləmə
              </div>
            </button>
          </div>

          <Button 
            onClick={() => setStep(2)} 
            disabled={!verificationType}
            className="w-full"
          >
            Davam Et
          </Button>
        </Card>
      )}

      {/* Step 2: PIN Təsdiqləməsi */}
      {step === 2 && (
        <Card className="p-8">
          <div className="text-center mb-6">
            {verificationType === 'ASAN' ? (
              <Shield className="w-16 h-16 text-blue-600 mx-auto mb-3" />
            ) : (
              <FileCheck className="w-16 h-16 text-purple-600 mx-auto mb-3" />
            )}
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {verificationType} İmza Təsdiqləməsi
            </h3>
            <p className="text-gray-600">
              PIN kodunuzu daxil edərək identifikasiya prosesini tamamlayın
            </p>
          </div>

          <div className="max-w-sm mx-auto space-y-4">
            <div>
              <Label htmlFor="idnumber">Şəxsiyyət Vəsiqəsi</Label>
              <Input
                id="idnumber"
                value={profile.idNumber}
                disabled
                className="bg-gray-50"
              />
            </div>

            <div>
              <Label htmlFor="pincode">PIN Kod</Label>
              <Input
                id="pincode"
                type="password"
                placeholder="••••"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                maxLength={8}
              />
              <p className="text-xs text-gray-500 mt-1">
                {verificationType} İmza PIN kodunuzu daxil edin
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-xs text-blue-800">
                ℹ️ <strong>Demo məqsədi üçün:</strong> İstənilən PIN kod qəbul ediləcək
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                Geri
              </Button>
              <Button onClick={handleVerification} disabled={loading} className="flex-1">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Təsdiq edilir...
                  </>
                ) : (
                  'Təsdiqlə'
                )}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Step 3: Uğurlu */}
      {step === 3 && (
        <Card className="p-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Təbriklər! 🎉</h3>
            <p className="text-gray-600 mb-4">
              Rəqəmsal identifikasiya uğurla təsdiqləndi
            </p>
            <p className="text-sm text-gray-500">
              Etibar balınız yenilənir...
            </p>
          </div>
        </Card>
      )}

      {/* Info */}
      <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <h4 className="font-bold mb-2">Niyə Rəqəmsal İdentifikasiya?</h4>
        <ul className="space-y-2 text-sm opacity-90">
          <li>✓ Etibar balınız avtomatik artır</li>
          <li>✓ Kredit müraciəti prosesi sürətlənir</li>
          <li>✓ Şəxsiyyət təhlükəsizliyi təmin olunur</li>
          <li>✓ Bütün fintech platformalarda istifadə edilə bilər</li>
        </ul>
      </Card>
    </div>
  );
}
