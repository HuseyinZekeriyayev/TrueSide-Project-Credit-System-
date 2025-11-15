import { useState, useEffect } from 'react';
import { 
  Shield, LogOut, Users, FileText, TrendingUp, DollarSign,
  CheckCircle, XCircle, Clock, AlertCircle 
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';

interface AdminPanelProps {
  user: any;
  onLogout: () => void;
}

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function AdminPanel({ user, onLogout }: AdminPanelProps) {
  const [loading, setLoading] = useState(true);
  const [statistics, setStatistics] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      // Load statistics
      const statsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/admin/statistics`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStatistics(statsData.statistics);
      }

      // Load applications
      const appsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/admin/applications`,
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
      console.error('Error loading admin data:', error);
      toast.error('Məlumatlar yüklənmədi');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200 gap-1">
            <CheckCircle className="w-3 h-3" />
            Təsdiqləndi
          </Badge>
        );
      case 'rejected':
        return (
          <Badge className="bg-red-100 text-red-700 border-red-200 gap-1">
            <XCircle className="w-3 h-3" />
            Rədd
          </Badge>
        );
      case 'under_review':
        return (
          <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 gap-1">
            <Clock className="w-3 h-3" />
            Baxılır
          </Badge>
        );
      default:
        return <Badge variant="outline">Gözləyir</Badge>;
    }
  };

  const getTrustScoreBadge = (score: number) => {
    if (score >= 71) {
      return <Badge className="bg-green-100 text-green-700 border-green-200">{score}</Badge>;
    }
    if (score >= 41) {
      return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">{score}</Badge>;
    }
    return <Badge className="bg-red-100 text-red-700 border-red-200">{score}</Badge>;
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">Admin Panel</h1>
                <p className="text-xs text-gray-500">Sistem İdarəçiliyi</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.user_metadata?.full_name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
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
        {/* Statistics Grid */}
        {statistics && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Ümumi İstifadəçi</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Users className="w-8 h-8 text-blue-600" />
                  <span className="text-3xl font-bold">{statistics.totalUsers}</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {statistics.verifiedUsers} təsdiqlənmiş
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Etibar Balı olan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                  <span className="text-3xl font-bold">{statistics.usersWithTrustScore}</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {statistics.totalUsers > 0 ? Math.round((statistics.usersWithTrustScore / statistics.totalUsers) * 100) : 0}% tamamlanma
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Ümumi Müraciət</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <FileText className="w-8 h-8 text-purple-600" />
                  <span className="text-3xl font-bold">{statistics.totalApplications}</span>
                </div>
                <div className="flex gap-2 mt-2 text-xs">
                  <span className="text-green-600">✓ {statistics.approvedApplications}</span>
                  <span className="text-red-600">✗ {statistics.rejectedApplications}</span>
                  <span className="text-yellow-600">⏱ {statistics.pendingApplications}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Təsdiqlənmiş Kredit</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-8 h-8 text-orange-600" />
                  <span className="text-3xl font-bold">₼{statistics.totalCreditAmount.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Ümumi məbləğ
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tabs */}
        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="applications">
              <FileText className="w-4 h-4 mr-2" />
              Müraciətlər
            </TabsTrigger>
            <TabsTrigger value="overview">
              <TrendingUp className="w-4 h-4 mr-2" />
              Ümumi Baxış
            </TabsTrigger>
          </TabsList>

          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle>Bütün Kredit Müraciətləri</CardTitle>
                <CardDescription>
                  {applications.length} müraciət
                </CardDescription>
              </CardHeader>
              <CardContent>
                {applications.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">Hələ müraciət yoxdur</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>İstifadəçi</TableHead>
                          <TableHead>Məbləğ</TableHead>
                          <TableHead>Müddət</TableHead>
                          <TableHead>Məqsəd</TableHead>
                          <TableHead>Etibar</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Tarix</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {applications.map((app) => (
                          <TableRow key={app.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{app.userFullName}</p>
                                <p className="text-xs text-gray-500">{app.userEmail}</p>
                              </div>
                            </TableCell>
                            <TableCell className="font-bold">₼{app.amount}</TableCell>
                            <TableCell>{app.duration} ay</TableCell>
                            <TableCell className="text-sm">{app.purpose}</TableCell>
                            <TableCell>{getTrustScoreBadge(app.trustScore)}</TableCell>
                            <TableCell>{getStatusBadge(app.status)}</TableCell>
                            <TableCell className="text-xs text-gray-600">
                              {new Date(app.appliedAt).toLocaleDateString('az')}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="overview">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Müraciət Statusları</CardTitle>
                </CardHeader>
                <CardContent>
                  {statistics && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="font-medium">Təsdiqləndi</span>
                        </div>
                        <span className="text-2xl font-bold text-green-700">{statistics.approvedApplications}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <XCircle className="w-5 h-5 text-red-600" />
                          <span className="font-medium">Rədd edildi</span>
                        </div>
                        <span className="text-2xl font-bold text-red-700">{statistics.rejectedApplications}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-yellow-600" />
                          <span className="font-medium">Baxılır</span>
                        </div>
                        <span className="text-2xl font-bold text-yellow-700">{statistics.pendingApplications}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>İstifadəçi Statistikası</CardTitle>
                </CardHeader>
                <CardContent>
                  {statistics && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <span className="font-medium">Ümumi istifadəçi</span>
                        <span className="text-2xl font-bold text-blue-700">{statistics.totalUsers}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <span className="font-medium">Təsdiqlənmiş kimlik</span>
                        <span className="text-2xl font-bold text-green-700">{statistics.verifiedUsers}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                        <span className="font-medium">Etibar balı var</span>
                        <span className="text-2xl font-bold text-purple-700">{statistics.usersWithTrustScore}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* System Info */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              Sistem Məlumatı
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-600 mb-1">Platform</p>
                <p className="font-medium">MikroKredit v1.0</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Backend</p>
                <p className="font-medium">Supabase + Hono</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Status</p>
                <p className="font-medium text-green-600">✓ Aktiv</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
