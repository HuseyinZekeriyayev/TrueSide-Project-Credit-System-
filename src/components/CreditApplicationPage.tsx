import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FileText, ArrowLeft, DollarSign, Calendar, Target, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';

interface CreditApplicationPageProps {
  user: any;
}

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function CreditApplicationPage({ user }: CreditApplicationPageProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);
  const [applicationResult, setApplicationResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    amount: '',
    duration: '',
    purpose: '',
  });

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/user/${user.id}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setUserProfile(data.user);
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  const getMaxCreditAmount = () => {
    if (!userProfile?.trustScore) return 0;
    if (userProfile.trustScore >= 71) return 5000;
    if (userProfile.trustScore >= 41) return 2000;
    return 500;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/apply-credit`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            amount: parseFloat(formData.amount),
            duration: parseInt(formData.duration),
            purpose: formData.purpose,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Müraciət göndərilmədi');
      }

      toast.success('Müraciət uğurla göndərildi!');
      setApplicationResult(data.application);
      setSubmitted(true);
    } catch (error: any) {
      console.error('Application error:', error);
      toast.error(error.message || 'Müraciət zamanı xəta baş verdi');
    } finally {
      setLoading(false);
    }
  };

  if (submitted && applicationResult) {
    const getStatusColor = (status: string) => {
      switch (status) {
        case 'approved':
          return 'bg-green-50 border-green-200';
        case 'rejected':
          return 'bg-red-50 border-red-200';
        case 'under_review':
          return 'bg-yellow-50 border-yellow-200';
        default:
          return 'bg-gray-50 border-gray-200';
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case 'approved':
          return <CheckCircle className="w-12 h-12 text-green-600" />;
        case 'rejected':
          return <AlertCircle className="w-12 h-12 text-red-600" />;
        default:
          return <AlertCircle className="w-12 h-12 text-yellow-600" />;
      }
    };

    const getStatusTitle = (status: string) => {
      switch (status) {
        case 'approved':
          return 'Müraciət Təsdiqləndi!';
        case 'rejected':
          return 'Müraciət Rədd Edildi';
        case 'under_review':
          return 'Müraciət Baxılır';
        default:
          return 'Müraciət Göndərildi';
      }
    };

    const getStatusMessage = (status: string) => {
      switch (status) {
        case 'approved':
          return `Təbriklər! ₼${applicationResult.amount} məbləğində kredit müraciətiniz təsdiqləndi. Bank tərəfindən sizinlə əlaqə saxlanılacaq.`;
        case 'rejected':
          return `Təəssüf ki, müraciətiniz təsdiq olunmadı. Etibar balınızı yüksəltmək üçün məlumatlarınızı yeniləyə və yenidən müraciət edə bilərsiniz.`;
        case 'under_review':
          return `Müraciətiniz yoxlanılır. Tələb olunan məbləğ maksimum limitdən çox olduğu üçün əlavə yoxlama tələb olunur. 1-2 iş günü ərzində cavab veriləcək.`;
        default:
          return 'Müraciətiniz uğurla göndərildi.';
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <Card className={`w-full max-w-lg text-center border-2 ${getStatusColor(applicationResult.status)}`}>
          <CardContent className="py-12">
            <div className="flex justify-center mb-4">
              {getStatusIcon(applicationResult.status)}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{getStatusTitle(applicationResult.status)}</h2>
            <p className="text-gray-600 mb-6">
              {getStatusMessage(applicationResult.status)}
            </p>

            <div className="bg-white rounded-xl p-6 mb-6 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Məbləğ</p>
                  <p className="font-bold text-gray-900">₼{applicationResult.amount}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Müddət</p>
                  <p className="font-bold text-gray-900">{applicationResult.duration} ay</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Etibar balı</p>
                  <p className="font-bold text-gray-900">{applicationResult.trustScore}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Müraciət ID</p>
                  <p className="font-bold text-gray-900 text-xs">{applicationResult.id}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ amount: '', duration: '', purpose: '' });
                }}
              >
                Yeni müraciət
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yüklənir...</p>
        </div>
      </div>
    );
  }

  if (!userProfile.trustScore) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="py-12 text-center">
            <AlertCircle className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Etibar balı yoxdur</h2>
            <p className="text-gray-600 mb-6">
              Kredit müraciəti etmək üçün əvvəlcə etibar balınızı hesablamalısınız.
            </p>
            <Link to="/data-collection">
              <Button>Məlumat toplama səhifəsinə get</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const maxAmount = getMaxCreditAmount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="container mx-auto max-w-3xl py-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Geriyə
          </Button>
        </Link>

        {/* Trust Score Summary */}
        <Card className="mb-6 bg-gradient-to-br from-blue-600 to-indigo-600 text-white border-0">
          <CardContent className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">Sizin etibar balınız</p>
                <p className="text-4xl font-bold">{userProfile.trustScore}</p>
              </div>
              <div className="text-right">
                <p className="text-blue-100 mb-1">Maksimum kredit limiti</p>
                <p className="text-3xl font-bold">₼{maxAmount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <FileText className="w-7 h-7 text-purple-600" />
              </div>
              <div>
                <CardTitle>Mikrokredit Müraciəti</CardTitle>
                <CardDescription>Kredit şərtlərini daxil edin</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Alert className="mb-6">
              <AlertDescription>
                Etibar balınıza əsasən ₼{maxAmount} məbləğinə qədər kredit ala bilərsiniz.
              </AlertDescription>
            </Alert>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="amount">Kredit məbləği (₼)</Label>
                <div className="relative mt-1">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="amount"
                    type="number"
                    placeholder={`Maksimum ${maxAmount}`}
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="pl-10"
                    min="100"
                    max={maxAmount}
                    required
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Minimum: ₼100, Maksimum: ₼{maxAmount}</p>
              </div>

              <div>
                <Label htmlFor="duration">Geri ödəmə müddəti</Label>
                <Select
                  value={formData.duration}
                  onValueChange={(value) => setFormData({ ...formData, duration: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 ay</SelectItem>
                    <SelectItem value="6">6 ay</SelectItem>
                    <SelectItem value="9">9 ay</SelectItem>
                    <SelectItem value="12">12 ay</SelectItem>
                    <SelectItem value="18">18 ay</SelectItem>
                    <SelectItem value="24">24 ay</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="purpose">Kredit məqsədi</Label>
                <Select
                  value={formData.purpose}
                  onValueChange={(value) => setFormData({ ...formData, purpose: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="business">Kiçik biznes</SelectItem>
                    <SelectItem value="education">Təhsil</SelectItem>
                    <SelectItem value="medical">Tibbi xərclər</SelectItem>
                    <SelectItem value="home_repair">Ev təmiri</SelectItem>
                    <SelectItem value="debt_consolidation">Borcların birləşdirilməsi</SelectItem>
                    <SelectItem value="emergency">Təcili ehtiyac</SelectItem>
                    <SelectItem value="other">Digər</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-bold text-gray-900 mb-2">Təxmini aylıq ödəniş</h4>
                {formData.amount && formData.duration ? (
                  <div>
                    <p className="text-3xl font-bold text-gray-900">
                      ₼{(parseFloat(formData.amount) * 1.15 / parseInt(formData.duration)).toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      * Təxmini hesablama, 15% illik faiz nəzərə alınıb
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">Məbləğ və müddəti daxil edin</p>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-900 mb-2">Nəzərə alın</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Müraciətiniz real vaxtda qiymətləndirilir</li>
                  <li>• Bank 1-2 iş günü ərzində əlaqə saxlayacaq</li>
                  <li>• Vaxtında ödəniş etibar balınızı artırır</li>
                </ul>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Göndərilir...' : 'Müraciət göndər'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
