import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Shield, TrendingUp, FileText, LogOut, CheckCircle, 
  AlertCircle, Clock, ArrowRight, Award, Smartphone, Database 
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';

interface UserDashboardProps {
  user: any;
  onLogout: () => void;
}

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function UserDashboard({ user, onLogout }: UserDashboardProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    loadUserData();
  }, [user]);

  const loadUserData = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      // Load user profile
      const profileResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/user/${user.id}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (profileResponse.ok) {
        const profileData = await profileResponse.json();
        setUserProfile(profileData.user);
      }

      // Load applications
      const appsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/user-applications/${user.id}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (appsResponse.ok) {
        const appsData = await appsResponse.json();
        setApplications(appsData.applications || []);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      toast.error('Məlumatlar yüklənmədi');
    } finally {
      setLoading(false);
    }
  };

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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-700 border-green-200">Təsdiqləndi</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-700 border-red-200">İmtina</Badge>;
      case 'under_review':
        return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Baxılır</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700 border-gray-200">Gözləyir</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yüklənir...</p>
        </div>
      </div>
    );
  }

  const completionPercentage = 
    (userProfile?.digitalIdentityVerified ? 33 : 0) +
    (userProfile?.alternativeDataCollected ? 34 : 0) +
    (userProfile?.trustScore ? 33 : 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">MikroKredit</h1>
                <p className="text-xs text-gray-500">Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{userProfile?.fullName}</p>
                <p className="text-xs text-gray-500">{userProfile?.email}</p>
              </div>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Çıxış
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Profile Completion Alert */}
        {completionPercentage < 100 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-bold text-yellow-900 mb-1">Profilinizi tamamlayın</h3>
                <p className="text-sm text-yellow-700 mb-3">
                  Etibar balınızı hesablamaq və mikrokredit müraciəti etmək üçün bütün addımları tamamlayın.
                </p>
                <Progress value={completionPercentage} className="mb-2" />
                <p className="text-xs text-yellow-600">{completionPercentage}% tamamlandı</p>
              </div>
            </div>
          </div>
        )}

        {/* Trust Score Card */}
        {userProfile?.trustScore !== null ? (
          <Card className={`mb-6 border-2 ${getTrustScoreColor(userProfile.trustScore)}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-6 h-6" />
                    Etibar Balınız
                  </CardTitle>
                  <CardDescription>
                    Son yeniləmə: {userProfile.lastScoreUpdate ? new Date(userProfile.lastScoreUpdate).toLocaleDateString('az') : 'N/A'}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-5xl font-bold">{userProfile.trustScore}</div>
                  <div className="text-sm font-medium">{getTrustScoreLabel(userProfile.trustScore)}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm">Risk səviyyəsi:</span>
                <Badge variant="outline">{userProfile.riskLevel === 'low' ? 'Aşağı' : userProfile.riskLevel === 'medium' ? 'Orta' : 'Yüksək'}</Badge>
              </div>
              <Progress value={userProfile.trustScore} className="h-3" />
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-6 border-2 border-dashed border-gray-300">
            <CardContent className="py-12 text-center">
              <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Etibar balınız hələ hesablanmayıb</h3>
              <p className="text-sm text-gray-600 mb-4">
                Etibar balı əldə etmək üçün identifikasiya və məlumat toplama addımlarını tamamlayın.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Action Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className={userProfile?.digitalIdentityVerified ? 'border-green-200 bg-green-50' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="w-5 h-5" />
                1. Rəqəmsal İdentifikasiya
              </CardTitle>
            </CardHeader>
            <CardContent>
              {userProfile?.digitalIdentityVerified ? (
                <div className="flex items-center gap-2 text-green-600 mb-3">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Təsdiqləndi</span>
                </div>
              ) : (
                <p className="text-sm text-gray-600 mb-3">
                  ASAN və ya SİMA İmza ilə kimliyinizi təsdiqləyin
                </p>
              )}
              {!userProfile?.digitalIdentityVerified && (
                <Link to="/verify-identity">
                  <Button className="w-full gap-2">
                    Başla <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          <Card className={userProfile?.alternativeDataCollected ? 'border-green-200 bg-green-50' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Database className="w-5 h-5" />
                2. Məlumat Toplama
              </CardTitle>
            </CardHeader>
            <CardContent>
              {userProfile?.alternativeDataCollected ? (
                <div className="flex items-center gap-2 text-green-600 mb-3">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Tamamlandı</span>
                </div>
              ) : (
                <p className="text-sm text-gray-600 mb-3">
                  Alternativ məlumatları paylaşın və etibar balı əldə edin
                </p>
              )}
              {!userProfile?.alternativeDataCollected ? (
                <Link to="/data-collection">
                  <Button className="w-full gap-2" disabled={!userProfile?.digitalIdentityVerified}>
                    Başla <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <Link to="/data-collection">
                  <Button variant="outline" className="w-full">
                    Yenilə
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          <Card className={applications.some(a => a.status === 'approved') ? 'border-green-200 bg-green-50' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="w-5 h-5" />
                3. Kredit Müraciəti
              </CardTitle>
            </CardHeader>
            <CardContent>
              {applications.length > 0 ? (
                <div className="flex items-center gap-2 text-blue-600 mb-3">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">{applications.length} müraciət</span>
                </div>
              ) : (
                <p className="text-sm text-gray-600 mb-3">
                  Mikrokredit üçün müraciət edin
                </p>
              )}
              <Link to="/apply-credit">
                <Button className="w-full gap-2" disabled={!userProfile?.trustScore}>
                  Müraciət et <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Applications History */}
        {applications.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Kredit Müraciətləri</CardTitle>
              <CardDescription>Bütün müraciətləriniz və statusları</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {applications.map((app) => (
                  <div key={app.id} className="border rounded-lg p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-bold text-gray-900">₼{app.amount}</p>
                        {getStatusBadge(app.status)}
                      </div>
                      <p className="text-sm text-gray-600">Müddət: {app.duration} ay</p>
                      <p className="text-sm text-gray-600">Məqsəd: {app.purpose}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Müraciət tarixi: {new Date(app.appliedAt).toLocaleString('az')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Etibar balı</p>
                      <p className="text-2xl font-bold">{app.trustScore}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
