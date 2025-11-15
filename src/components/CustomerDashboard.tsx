import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Shield, LogOut, TrendingUp, AlertCircle, CheckCircle, 
  Smartphone, Home, FileText, Users, Activity, Plus,
  Clock, DollarSign, Award, ChevronRight
} from 'lucide-react';
import { TrustScoreGauge } from './TrustScoreGauge';
import { DigitalIdVerification } from './DigitalIdVerification';
import { DataSourcesForm } from './DataSourcesForm';
import { LoanApplicationForm } from './LoanApplicationForm';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface CustomerDashboardProps {
  profile: any;
  onLogout: () => void;
  onProfileUpdate: (token: string) => void;
}

export function CustomerDashboard({ profile, onLogout, onProfileUpdate }: CustomerDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loans, setLoans] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadLoans();
    loadStats();
  }, []);

  const loadLoans = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/my-loans`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setLoans(data);
      }
    } catch (error) {
      console.error('Kreditlər yüklənmədi:', error);
    }
  };

  const loadStats = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/stats`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Statistika yüklənmədi:', error);
    }
  };

  const handleVerificationComplete = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      await onProfileUpdate(session.access_token);
    }
  };

  const handleDataSourcesUpdate = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      await onProfileUpdate(session.access_token);
    }
  };

  const handleLoanSuccess = () => {
    loadLoans();
  };

  const getRiskColor = (riskLevel: string) => {
    if (riskLevel.includes('Aşağı')) return 'text-green-600 bg-green-50 border-green-200';
    if (riskLevel.includes('Orta')) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">Təsdiqləndi</span>;
      case 'pending':
        return <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-semibold">Gözləmədə</span>;
      case 'rejected':
        return <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold">Rədd edildi</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold">{status}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">TrustScore</h1>
                <p className="text-xs text-gray-600">{profile.fullName}</p>
              </div>
            </div>
            <Button variant="ghost" onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Çıxış
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="dashboard">
              <Activity className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="verification">
              <Shield className="w-4 h-4 mr-2" />
              İdentifikasiya
            </TabsTrigger>
            <TabsTrigger value="data">
              <FileText className="w-4 h-4 mr-2" />
              Məlumatlar
            </TabsTrigger>
            <TabsTrigger value="loans">
              <DollarSign className="w-4 h-4 mr-2" />
              Kreditlər
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Etibar Balı */}
            <Card className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">Etibar Balınız</h2>
                  <p className="text-sm text-gray-600">
                    {profile.digitalIdVerified 
                      ? 'Rəqəmsal identifikasiya təsdiqləndi ✓' 
                      : 'Rəqəmsal identifikasiya gözlənilir'}
                  </p>
                </div>
                {!profile.digitalIdVerified && (
                  <Button size="sm" onClick={() => setActiveTab('verification')}>
                    İndi Təsdiqlə
                  </Button>
                )}
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <TrustScoreGauge score={profile.trustScore || 0} />
                
                <div className="space-y-4">
                  <div className={`border-2 rounded-lg p-4 ${getRiskColor(profile.riskLevel || 'Yoxlanılmamış')}`}>
                    <div className="text-sm font-semibold mb-1">Risk Səviyyəsi</div>
                    <div className="text-2xl font-bold">{profile.riskLevel || 'Yoxlanılmamış'}</div>
                  </div>
                  
                  <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
                    <div className="text-sm font-semibold text-blue-800 mb-1">Maksimum Kredit Məbləği</div>
                    <div className="text-2xl font-bold text-blue-900">
                      ₼{profile.maxLoanAmount?.toLocaleString() || '0'}
                    </div>
                  </div>

                  <div className="border-2 border-purple-200 bg-purple-50 rounded-lg p-4">
                    <div className="text-sm font-semibold text-purple-800 mb-1">Təxmini Faiz Dərəcəsi</div>
                    <div className="text-2xl font-bold text-purple-900">
                      {profile.trustScore >= 75 ? '12%' : profile.trustScore >= 50 ? '18%' : '24%'}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Sürətli Fəaliyyətlər */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('verification')}>
                <Shield className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Rəqəmsal İD</h3>
                <p className="text-sm text-gray-600 mb-3">ASAN/SİMA İmza ilə təsdiq</p>
                <div className="flex items-center text-blue-600 text-sm font-semibold">
                  Davam et <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('data')}>
                <FileText className="w-8 h-8 text-purple-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Məlumat Əlavə Et</h3>
                <p className="text-sm text-gray-600 mb-3">Balınızı artırmaq üçün</p>
                <div className="flex items-center text-purple-600 text-sm font-semibold">
                  Davam et <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab('loans')}>
                <DollarSign className="w-8 h-8 text-green-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Kredit Müraciəti</h3>
                <p className="text-sm text-gray-600 mb-3">Dərhal müraciət göndər</p>
                <div className="flex items-center text-green-600 text-sm font-semibold">
                  Davam et <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </Card>
            </div>

            {/* Son Kreditlər */}
            {loans.length > 0 && (
              <Card className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">Son Kredit Müraciətləri</h3>
                <div className="space-y-3">
                  {loans.slice(0, 3).map((loan) => (
                    <div key={loan.loanId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">₼{loan.amount.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">{loan.purpose}</div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(loan.status)}
                        <div className="text-xs text-gray-500 mt-1">{new Date(loan.createdAt).toLocaleDateString('az-AZ')}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Platform Statistikası */}
            {stats && (
              <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <h3 className="font-bold mb-4">Platform Statistikası</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-2xl font-bold">{stats.totalUsers}</div>
                    <div className="text-sm opacity-90">İstifadəçi</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.verifiedUsers}</div>
                    <div className="text-sm opacity-90">Təsdiqlənmiş</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">₼{(stats.totalLoanAmount / 1000).toFixed(1)}K</div>
                    <div className="text-sm opacity-90">Ümumi Kredit</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.avgTrustScore}</div>
                    <div className="text-sm opacity-90">Orta Bal</div>
                  </div>
                </div>
              </Card>
            )}
          </TabsContent>

          {/* Verification Tab */}
          <TabsContent value="verification">
            <DigitalIdVerification 
              profile={profile} 
              onVerificationComplete={handleVerificationComplete}
            />
          </TabsContent>

          {/* Data Sources Tab */}
          <TabsContent value="data">
            <DataSourcesForm 
              profile={profile}
              onUpdateComplete={handleDataSourcesUpdate}
            />
          </TabsContent>

          {/* Loans Tab */}
          <TabsContent value="loans" className="space-y-6">
            <LoanApplicationForm 
              profile={profile}
              onSuccess={handleLoanSuccess}
            />

            {/* Mövcud Kreditlər */}
            {loans.length > 0 && (
              <Card className="p-6">
                <h3 className="font-bold text-gray-900 mb-4">Kredit Tarixçəsi</h3>
                <div className="space-y-4">
                  {loans.map((loan) => (
                    <div key={loan.loanId} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="font-semibold text-gray-900 text-lg">₼{loan.amount.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">{loan.purpose}</div>
                        </div>
                        {getStatusBadge(loan.status)}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div>
                          <div className="text-gray-600">Müddət</div>
                          <div className="font-semibold">{loan.term} ay</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Faiz</div>
                          <div className="font-semibold">{loan.interestRate}%</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Etibar Balı</div>
                          <div className="font-semibold">{loan.trustScore}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Tarix</div>
                          <div className="font-semibold">{new Date(loan.createdAt).toLocaleDateString('az-AZ')}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
