import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// ============================================
// ETIBAR BALI HESABLAMA ALQORİTMİ
// ============================================

interface UserDataSources {
  mobile?: {
    activeMonths: number;
    avgRechargeAmount: number;
    rechargeFrequency: number;
    balanceConsistency: number;
  };
  utilities?: {
    onTimePayments: number;
    totalPayments: number;
    averageDelay: number;
  };
  government?: {
    taxCompliance: boolean;
    fines: number;
    asanUsageFrequency: number;
  };
  social?: {
    stableEmployment: boolean;
    communityTrust: number;
    references: number;
  };
  financial?: {
    previousLoans: number;
    repaymentRate: number;
    bankAccountAge: number;
  };
}

function calculateTrustScore(data: UserDataSources): number {
  let score = 0;
  
  // Mobil operator məlumatları (25 bal)
  if (data.mobile) {
    const mobileScore = 
      (data.mobile.activeMonths / 36) * 8 + // 8 bal - aktivlik müddəti
      (data.mobile.avgRechargeAmount / 50) * 7 + // 7 bal - balans doldurma məbləği
      (data.mobile.rechargeFrequency / 12) * 5 + // 5 bal - tezlik
      (data.mobile.balanceConsistency / 100) * 5; // 5 bal - sabitlik
    score += Math.min(mobileScore, 25);
  }
  
  // Kommunal ödənişlər (20 bal)
  if (data.utilities) {
    const utilityScore = 
      (data.utilities.onTimePayments / data.utilities.totalPayments) * 15 + // 15 bal - vaxtında ödəniş
      (data.utilities.averageDelay === 0 ? 5 : Math.max(0, 5 - data.utilities.averageDelay / 10)); // 5 bal - gecikmə
    score += Math.min(utilityScore, 20);
  }
  
  // Dövlət xidmətləri (20 bal)
  if (data.government) {
    const govScore = 
      (data.government.taxCompliance ? 10 : 0) + // 10 bal - vergi ödənişi
      Math.max(0, 5 - data.government.fines) + // 5 bal - cərimələr
      (data.government.asanUsageFrequency / 20) * 5; // 5 bal - ASAN aktivliyi
    score += Math.min(govScore, 20);
  }
  
  // Sosial göstəricilər (15 bal)
  if (data.social) {
    const socialScore = 
      (data.social.stableEmployment ? 7 : 0) + // 7 bal - sabit iş
      (data.social.communityTrust / 100) * 5 + // 5 bal - icma etimadı
      (data.social.references / 5) * 3; // 3 bal - referanslar
    score += Math.min(socialScore, 15);
  }
  
  // Maliyyə tarixçəsi (20 bal)
  if (data.financial) {
    const financialScore = 
      (data.financial.previousLoans > 0 ? 5 : 0) + // 5 bal - əvvəlki kreditlər
      (data.financial.repaymentRate / 100) * 10 + // 10 bal - geri ödəmə nisbəti
      (data.financial.bankAccountAge / 60) * 5; // 5 bal - bank hesabı yaşı
    score += Math.min(financialScore, 20);
  }
  
  return Math.round(Math.min(score, 100));
}

function getRiskLevel(score: number): string {
  if (score >= 75) return 'Aşağı Risk';
  if (score >= 50) return 'Orta Risk';
  if (score >= 30) return 'Yüksək Risk';
  return 'Çox Yüksək Risk';
}

function getMaxLoanAmount(score: number): number {
  if (score >= 75) return 10000;
  if (score >= 50) return 5000;
  if (score >= 30) return 2000;
  return 500;
}

// ============================================
// İSTİFADƏÇİ QEYDİYYATI
// ============================================

app.post('/make-server-2c18ff65/signup', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, fullName, phone, idNumber, userType } = body;

    if (!email || !password || !fullName || !phone || !idNumber) {
      return c.json({ error: 'Bütün sahələr doldurulmalıdır' }, 400);
    }

    // Supabase auth istifadəçisi yaradılır
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { fullName, phone, idNumber, userType: userType || 'customer' }
    });

    if (authError) {
      console.log(`Qeydiyyat xətası: ${authError.message}`);
      return c.json({ error: authError.message }, 400);
    }

    // İstifadəçi profili yaradılır
    const userProfile = {
      userId: authData.user.id,
      email,
      fullName,
      phone,
      idNumber,
      userType: userType || 'customer',
      trustScore: 0,
      riskLevel: 'Yoxlanılmamış',
      digitalIdVerified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await kv.set(`user:${authData.user.id}`, userProfile);

    return c.json({
      success: true,
      userId: authData.user.id,
      message: 'Qeydiyyat uğurla tamamlandı'
    });

  } catch (error) {
    console.log(`Qeydiyyat zamanı xəta: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// RƏQƏMSAl İDENTİFİKASİYA (ASAN/SİMA İmza)
// ============================================

app.post('/make-server-2c18ff65/verify-digital-id', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    const body = await c.req.json();
    const { verificationType, documentData } = body;

    // İstifadəçi profilini yüklə
    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'İstifadəçi tapılmadı' }, 404);
    }

    // Rəqəmsal identifikasiya məlumatı
    const digitalId = {
      userId: user.id,
      verificationType, // 'ASAN' və ya 'SIMA'
      verifiedAt: new Date().toISOString(),
      documentData,
      status: 'verified'
    };

    await kv.set(`digitalid:${user.id}`, digitalId);

    // İstifadəçi profilini yenilə
    userProfile.digitalIdVerified = true;
    userProfile.verificationType = verificationType;
    userProfile.updatedAt = new Date().toISOString();
    
    // ASAN istifadəsi ilə bağlı bal artırımı
    if (!userProfile.dataSources) {
      userProfile.dataSources = {};
    }
    if (!userProfile.dataSources.government) {
      userProfile.dataSources.government = {
        taxCompliance: true,
        fines: 0,
        asanUsageFrequency: 1
      };
    }

    // Etibar balını yenidən hesabla
    const newScore = calculateTrustScore(userProfile.dataSources || {});
    userProfile.trustScore = newScore;
    userProfile.riskLevel = getRiskLevel(newScore);
    userProfile.maxLoanAmount = getMaxLoanAmount(newScore);

    await kv.set(`user:${user.id}`, userProfile);

    return c.json({
      success: true,
      message: 'Rəqəmsal identifikasiya təsdiqləndi',
      trustScore: newScore,
      riskLevel: userProfile.riskLevel
    });

  } catch (error) {
    console.log(`Rəqəmsal identifikasiya xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// ALTERNATİV MƏLUMAT ƏLAVƏ ET
// ============================================

app.post('/make-server-2c18ff65/add-data-sources', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    const body = await c.req.json();
    const { dataSources } = body;

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'İstifadəçi tapılmadı' }, 404);
    }

    // Məlumat mənbələrini birləşdir
    userProfile.dataSources = {
      ...userProfile.dataSources,
      ...dataSources
    };

    // Etibar balını hesabla
    const trustScore = calculateTrustScore(userProfile.dataSources);
    userProfile.trustScore = trustScore;
    userProfile.riskLevel = getRiskLevel(trustScore);
    userProfile.maxLoanAmount = getMaxLoanAmount(trustScore);
    userProfile.updatedAt = new Date().toISOString();

    await kv.set(`user:${user.id}`, userProfile);

    return c.json({
      success: true,
      trustScore,
      riskLevel: userProfile.riskLevel,
      maxLoanAmount: userProfile.maxLoanAmount
    });

  } catch (error) {
    console.log(`Məlumat əlavə etmə xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// İSTİFADƏÇİ PROFİLİNİ GÖTÜR
// ============================================

app.get('/make-server-2c18ff65/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'İstifadəçi tapılmadı' }, 404);
    }

    // Həssas məlumatları silmə
    delete userProfile.dataSources;

    return c.json(userProfile);

  } catch (error) {
    console.log(`Profil yükləmə xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// KREDİT MÜRACİƏTİ
// ============================================

app.post('/make-server-2c18ff65/loan-application', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    const body = await c.req.json();
    const { amount, purpose, term } = body;

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'İstifadəçi tapılmadı' }, 404);
    }

    if (!userProfile.digitalIdVerified) {
      return c.json({ 
        error: 'Kredit müraciəti üçün rəqəmsal identifikasiya tələb olunur',
        requiresVerification: true
      }, 400);
    }

    if (amount > userProfile.maxLoanAmount) {
      return c.json({ 
        error: `Maksimum kredit məbləği: ₼${userProfile.maxLoanAmount}`,
        maxAmount: userProfile.maxLoanAmount
      }, 400);
    }

    // Kredit müraciəti yaradılır
    const loanId = `LOAN-${Date.now()}-${user.id.substring(0, 8)}`;
    const application = {
      loanId,
      userId: user.id,
      amount,
      purpose,
      term,
      trustScore: userProfile.trustScore,
      riskLevel: userProfile.riskLevel,
      status: userProfile.trustScore >= 50 ? 'approved' : 'pending',
      interestRate: userProfile.trustScore >= 75 ? 12 : userProfile.trustScore >= 50 ? 18 : 24,
      createdAt: new Date().toISOString(),
      approvedAt: userProfile.trustScore >= 50 ? new Date().toISOString() : null
    };

    await kv.set(`loan:${loanId}`, application);
    
    // İstifadəçi kreditləri siyahısına əlavə et
    const userLoans = await kv.get(`userloans:${user.id}`) || [];
    userLoans.push(loanId);
    await kv.set(`userloans:${user.id}`, userLoans);

    return c.json({
      success: true,
      loanId,
      status: application.status,
      interestRate: application.interestRate,
      message: application.status === 'approved' 
        ? 'Kredit müraciətiniz təsdiqləndi!' 
        : 'Kredit müraciətiniz yoxlanılır'
    });

  } catch (error) {
    console.log(`Kredit müraciəti xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// İSTİFADƏÇİ KREDİTLƏRİ
// ============================================

app.get('/make-server-2c18ff65/my-loans', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    const loanIds = await kv.get(`userloans:${user.id}`) || [];
    const loans = await Promise.all(
      loanIds.map(id => kv.get(id))
    );

    return c.json(loans.filter(Boolean));

  } catch (error) {
    console.log(`Kreditləri yükləmə xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// BANK/FINTECH: MÜŞTƏRİ SORĞUSU
// ============================================

app.post('/make-server-2c18ff65/bank/check-customer', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    // Bank istifadəçisi olduğunu yoxla
    const bankUser = await kv.get(`user:${user.id}`);
    if (!bankUser || bankUser.userType !== 'bank') {
      return c.json({ error: 'Yalnız bank istifadəçiləri üçün əlçatandır' }, 403);
    }

    const body = await c.req.json();
    const { customerId } = body;

    const customer = await kv.get(`user:${customerId}`);
    if (!customer) {
      return c.json({ error: 'Müştəri tapılmadı' }, 404);
    }

    // Sorğu qeydini saxla
    const queryId = `QUERY-${Date.now()}-${user.id.substring(0, 8)}`;
    await kv.set(queryId, {
      queryId,
      bankId: user.id,
      customerId,
      timestamp: new Date().toISOString()
    });

    return c.json({
      customerId,
      fullName: customer.fullName,
      trustScore: customer.trustScore,
      riskLevel: customer.riskLevel,
      maxLoanAmount: customer.maxLoanAmount,
      digitalIdVerified: customer.digitalIdVerified,
      verificationType: customer.verificationType,
      accountAge: Math.floor((Date.now() - new Date(customer.createdAt).getTime()) / (1000 * 60 * 60 * 24))
    });

  } catch (error) {
    console.log(`Müştəri sorğusu xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// BANK/FINTECH: BÜTÜN MÜŞTƏRİLƏR
// ============================================

app.get('/make-server-2c18ff65/bank/customers', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    const bankUser = await kv.get(`user:${user.id}`);
    if (!bankUser || bankUser.userType !== 'bank') {
      return c.json({ error: 'Yalnız bank istifadəçiləri üçün əlçatandır' }, 403);
    }

    // Bütün istifadəçiləri götür
    const allUsers = await kv.getByPrefix('user:');
    const customers = allUsers
      .filter(u => u.userType === 'customer')
      .map(u => ({
        userId: u.userId,
        fullName: u.fullName,
        phone: u.phone,
        trustScore: u.trustScore,
        riskLevel: u.riskLevel,
        maxLoanAmount: u.maxLoanAmount,
        digitalIdVerified: u.digitalIdVerified,
        createdAt: u.createdAt
      }));

    return c.json(customers);

  } catch (error) {
    console.log(`Müştəri siyahısı xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// STATİSTİKA
// ============================================

app.get('/make-server-2c18ff65/stats', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'İcazəsiz giriş' }, 401);
    }

    const allUsers = await kv.getByPrefix('user:');
    const allLoans = await kv.getByPrefix('loan:');

    const customers = allUsers.filter(u => u.userType === 'customer');
    const verifiedUsers = customers.filter(u => u.digitalIdVerified);
    const approvedLoans = allLoans.filter(l => l.status === 'approved');
    
    const totalLoanAmount = approvedLoans.reduce((sum, l) => sum + (l.amount || 0), 0);
    const avgTrustScore = customers.reduce((sum, u) => sum + (u.trustScore || 0), 0) / (customers.length || 1);

    return c.json({
      totalUsers: customers.length,
      verifiedUsers: verifiedUsers.length,
      totalLoans: allLoans.length,
      approvedLoans: approvedLoans.length,
      totalLoanAmount,
      avgTrustScore: Math.round(avgTrustScore)
    });

  } catch (error) {
    console.log(`Statistika xətası: ${error}`);
    return c.json({ error: 'Server xətası' }, 500);
  }
});

// ============================================
// DEMO HESABLAR YARATMA (İNİTİALİZATİON)
// ============================================

async function initializeDemoAccounts() {
  try {
    // Demo istifadəçi
    const demoUserEmail = 'user@demo.com';
    const demoUserCheck = await kv.getByPrefix('user:');
    const demoUserExists = demoUserCheck.some(u => u.email === demoUserEmail);

    if (!demoUserExists) {
      const { data: demoUser, error: demoUserError } = await supabase.auth.admin.createUser({
        email: demoUserEmail,
        password: 'demo123',
        email_confirm: true,
        user_metadata: {
          fullName: 'Demo İstifadəçi',
          phone: '+994501234567',
          idNumber: 'AZE1234567',
          userType: 'customer'
        }
      });

      if (!demoUserError && demoUser.user) {
        await kv.set(`user:${demoUser.user.id}`, {
          userId: demoUser.user.id,
          email: demoUserEmail,
          fullName: 'Demo İstifadəçi',
          phone: '+994501234567',
          idNumber: 'AZE1234567',
          userType: 'customer',
          trustScore: 72,
          riskLevel: 'Orta Risk',
          maxLoanAmount: 5000,
          digitalIdVerified: true,
          verificationType: 'ASAN',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        console.log('Demo istifadəçi hesabı yaradıldı');
      }
    }

    // Demo bank
    const demoBankEmail = 'bank@demo.com';
    const demoBankCheck = await kv.getByPrefix('user:');
    const demoBankExists = demoBankCheck.some(u => u.email === demoBankEmail);

    if (!demoBankExists) {
      const { data: demoBank, error: demoBankError } = await supabase.auth.admin.createUser({
        email: demoBankEmail,
        password: 'demo123',
        email_confirm: true,
        user_metadata: {
          fullName: 'Demo Bank',
          phone: '+994501111111',
          idNumber: '1234567890',
          userType: 'bank'
        }
      });

      if (!demoBankError && demoBank.user) {
        await kv.set(`user:${demoBank.user.id}`, {
          userId: demoBank.user.id,
          email: demoBankEmail,
          fullName: 'Demo Bank',
          phone: '+994501111111',
          idNumber: '1234567890',
          userType: 'bank',
          trustScore: 0,
          riskLevel: 'N/A',
          digitalIdVerified: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        console.log('Demo bank hesabı yaradıldı');
      }
    }

  } catch (error) {
    console.log(`Demo hesablar yaradılarkən xəta: ${error}`);
  }
}

// Demo hesabları başlanğıcda yarat
initializeDemoAccounts();

Deno.serve(app.fetch);