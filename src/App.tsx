import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './utils/supabase/info';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { CustomerDashboard } from './components/CustomerDashboard';
import { BankDashboard } from './components/BankDashboard';
import { Toaster } from './components/ui/sonner';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<'landing' | 'auth'>('landing');

  useEffect(() => {
    // Sessiyanı yoxla
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        loadUserProfile(session.access_token);
      } else {
        setLoading(false);
      }
    });

    // Auth dəyişikliklərini dinlə
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        loadUserProfile(session.access_token);
      } else {
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (accessToken: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-2c18ff65/profile`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        const profile = await response.json();
        setUserProfile(profile);
      }
    } catch (error) {
      console.error('Profil yükləmə xətası:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setUserProfile(null);
    setCurrentPage('landing');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yüklənir...</p>
        </div>
      </div>
    );
  }

  // İstifadəçi daxil olubsa
  if (session && userProfile) {
    if (userProfile.userType === 'bank') {
      return (
        <>
          <BankDashboard profile={userProfile} onLogout={handleLogout} />
          <Toaster />
        </>
      );
    } else {
      return (
        <>
          <CustomerDashboard profile={userProfile} onLogout={handleLogout} onProfileUpdate={loadUserProfile} />
          <Toaster />
        </>
      );
    }
  }

  // İstifadəçi daxil olmayıbsa
  if (currentPage === 'auth') {
    return (
      <>
        <AuthPage onBack={() => setCurrentPage('landing')} />
        <Toaster />
      </>
    );
  }

  return <LandingPage onGetStarted={() => setCurrentPage('auth')} />;
}