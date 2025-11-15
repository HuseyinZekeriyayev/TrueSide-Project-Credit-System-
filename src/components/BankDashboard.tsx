import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Building2, LogOut, Search, Users, TrendingUp, DollarSign,
  Shield, Activity, FileText, AlertCircle, CheckCircle, Clock
} from 'lucide-react';
import { TrustScoreGauge } from './TrustScoreGauge';
import { toast } from 'sonner@2.0.3';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface BankDashboardProps {
  profile: any;
  onLogout: () => void;
}

export function BankDashboard({ profile, onLogout }: BankDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [customers, setCustomers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<any>(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    loadCustomers();
    loadStats();
  }, []);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/bank/customers`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setCustomers(data);
      } else {
        console.error('Müştəri siyahısı yüklənmədi');
      }
    } catch (error) {
      console.error('Müştərilər yüklənmədi:', error);
    } finally {
      setLoading(false);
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

  const handleSearch = async () => {
    if (!searchId.trim()) {
      toast.error('Müştəri ID daxil edin');
      return;
    }

    setSearching(true);
    setSearchResult(null);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error('Sessiya tapılmadı');
        return;
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/bank/check-customer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            customerId: searchId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || 'Müştəri tapılmadı');
        return;
      }

      setSearchResult(data);
      toast.success('Müştəri məlumatları yükləndi');

    } catch (error) {
      console.error('Axtarış xətası:', error);
      toast.error('Server xətası');
    } finally {
      setSearching(false);
    }
  };

  const getRiskColor = (riskLevel: string) => {
    if (riskLevel?.includes('Aşağı')) return 'text-green-600 bg-green-50 border-green-200';
    if (riskLevel?.includes('Orta')) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">TrustScore Bank Portal</h1>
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
            <TabsTrigger value="search">
              <Search className="w-4 h-4 mr-2" />
              Müştəri Sorğusu
            </TabsTrigger>
            <TabsTrigger value="customers">
              <Users className="w-4 h-4 mr-2" />
              Bütün Müştərilər
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            {stats && (
              <div className="grid md:grid-cols-4 gap-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stats.totalUsers}</div>
                  <div className="text-sm text-gray-600">Ümumi İstifadəçi</div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stats.verifiedUsers}</div>
                  <div className="text-sm text-gray-600">Təsdiqlənmiş</div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <DollarSign className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">₼{(stats.totalLoanAmount / 1000).toFixed(1)}K</div>
                  <div className="text-sm text-gray-600">Ümumi Kredit</div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <TrendingUp className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stats.avgTrustScore}</div>
                  <div className="text-sm text-gray-600">Orta Etibar Balı</div>
                </Card>
              </div>
            )}

            {/* Platform Info */}
            <Card className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <h3 className="text-xl font-bold mb-4">TrustScore API Xidməti</h3>
              <p className="mb-6 opacity-90">
                Real-time müştəri etibar sorğuları və risk qiymətləndirməsi xidməti
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold mb-1">API v1.0</div>
                  <div className="text-sm opacity-90">Real-time sorğu</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold mb-1">&lt;200ms</div>
                  <div className="text-sm opacity-90">Sorğu sürəti</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold mb-1">99.9%</div>
                  <div className="text-sm opacity-90">Uptime</div>
                </div>
              </div>
            </Card>

            {/* Recent Customers */}
            <Card className="p-6">
              <h3 className="font-bold text-gray-900 mb-4">Son Qeydiyyatlar</h3>
              <div className="space-y-3">
                {customers.slice(0, 5).map((customer) => (
                  <div key={customer.userId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{customer.fullName}</div>
                        <div className="text-sm text-gray-600">{customer.phone}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${getScoreColor(customer.trustScore || 0)}`}>
                        {customer.trustScore || 0}
                      </div>
                      <div className="text-xs text-gray-500">Etibar Balı</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Search Tab */}
          <TabsContent value="search" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Müştəri Etibar Sorğusu</h3>
              <p className="text-gray-600 mb-6">
                Müştəri ID ilə real-time etibar balı və risk qiymətləndirməsi
              </p>

              <div className="flex gap-3 mb-6">
                <div className="flex-1">
                  <Label htmlFor="search-id">Müştəri ID</Label>
                  <Input
                    id="search-id"
                    placeholder="İstifadəçi ID daxil edin"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} disabled={searching}>
                    {searching ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Axtarılır...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 mr-2" />
                        Sorğu Göndər
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Search Result */}
              {searchResult && (
                <div className="border-t pt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4">Müştəri Məlumatları</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm text-gray-600">Ad Soyad</div>
                          <div className="font-semibold text-gray-900">{searchResult.fullName}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Müştəri ID</div>
                          <div className="font-mono text-sm text-gray-900">{searchResult.customerId}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Hesab Yaşı</div>
                          <div className="font-semibold text-gray-900">{searchResult.accountAge} gün</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Rəqəmsal İD</div>
                          <div className="flex items-center gap-2">
                            {searchResult.digitalIdVerified ? (
                              <>
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-green-600 font-semibold">Təsdiqlənmiş</span>
                                <span className="text-sm text-gray-500">({searchResult.verificationType})</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="w-4 h-4 text-orange-600" />
                                <span className="text-orange-600 font-semibold">Təsdiqlənməmiş</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-4">Risk Qiymətləndirməsi</h4>
                      <TrustScoreGauge score={searchResult.trustScore || 0} />
                      
                      <div className="mt-6 space-y-3">
                        <div className={`border-2 rounded-lg p-4 ${getRiskColor(searchResult.riskLevel)}`}>
                          <div className="text-sm font-semibold mb-1">Risk Səviyyəsi</div>
                          <div className="text-xl font-bold">{searchResult.riskLevel}</div>
                        </div>
                        
                        <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
                          <div className="text-sm font-semibold text-blue-800 mb-1">Tövsiyə Kredit Limiti</div>
                          <div className="text-xl font-bold text-blue-900">
                            ₼{searchResult.maxLoanAmount?.toLocaleString() || '0'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-2">
                      <strong>Qiymətləndirmə:</strong>
                    </div>
                    <p className="text-sm text-gray-700">
                      {searchResult.trustScore >= 75 && "Müştəri yüksək etibarlılıq göstərir. Kredit təsdiqinə tövsiyə olunur."}
                      {searchResult.trustScore >= 50 && searchResult.trustScore < 75 && "Müştəri orta səviyyə etibarlılıq göstərir. Standart şərtlərlə kredit veriləbilər."}
                      {searchResult.trustScore >= 30 && searchResult.trustScore < 50 && "Müştəri aşağı etibarlılıq göstərir. Əlavə təminat və ya zamin tələb oluna bilər."}
                      {searchResult.trustScore < 30 && "Müştəri çox aşağı etibarlılıq göstərir. Kredit verilməsi tövsiyə olunmur."}
                    </p>
                  </div>
                </div>
              )}
            </Card>

            {/* API Info */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-3">🔌 API İnteqrasiya</h4>
              <p className="text-sm text-blue-800 mb-4">
                TrustScore API-ni öz sisteminizə inteqrasiya edərək real-time etibar sorğuları göndərə bilərsiniz.
              </p>
              <div className="bg-white rounded-lg p-4 font-mono text-xs">
                <div className="text-gray-600 mb-2">POST /bank/check-customer</div>
                <div className="text-gray-800">
                  {`{
  "customerId": "user-id-here"
}`}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Bütün Müştərilər</h3>
                  <p className="text-sm text-gray-600">Platformada qeydiyyatlı istifadəçilər</p>
                </div>
                <Button onClick={loadCustomers} variant="outline" disabled={loading}>
                  {loading ? 'Yüklənir...' : 'Yenilə'}
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 text-sm font-semibold text-gray-700">Müştəri</th>
                      <th className="text-left p-3 text-sm font-semibold text-gray-700">Əlaqə</th>
                      <th className="text-center p-3 text-sm font-semibold text-gray-700">Etibar Balı</th>
                      <th className="text-center p-3 text-sm font-semibold text-gray-700">Risk</th>
                      <th className="text-center p-3 text-sm font-semibold text-gray-700">Max Kredit</th>
                      <th className="text-center p-3 text-sm font-semibold text-gray-700">İD Status</th>
                      <th className="text-right p-3 text-sm font-semibold text-gray-700">Qeydiyyat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((customer) => (
                      <tr key={customer.userId} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <div className="font-semibold text-gray-900">{customer.fullName}</div>
                          <div className="text-xs text-gray-500 font-mono">{customer.userId.substring(0, 8)}...</div>
                        </td>
                        <td className="p-3">
                          <div className="text-sm text-gray-600">{customer.phone}</div>
                        </td>
                        <td className="p-3 text-center">
                          <div className={`text-lg font-bold ${getScoreColor(customer.trustScore || 0)}`}>
                            {customer.trustScore || 0}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex justify-center">
                            <span className={`px-2 py-1 rounded text-xs font-semibold border-2 ${getRiskColor(customer.riskLevel)}`}>
                              {customer.riskLevel || 'N/A'}
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <div className="font-semibold text-gray-900">
                            ₼{customer.maxLoanAmount?.toLocaleString() || '0'}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex justify-center">
                            {customer.digitalIdVerified ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <AlertCircle className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                        </td>
                        <td className="p-3 text-right text-sm text-gray-600">
                          {new Date(customer.createdAt).toLocaleDateString('az-AZ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {customers.length === 0 && !loading && (
                <div className="text-center py-12 text-gray-500">
                  Hələ qeydiyyatlı müştəri yoxdur
                </div>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}