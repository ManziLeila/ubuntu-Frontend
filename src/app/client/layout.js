'use client';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../lib/api';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Spinner from '../../components/ui/Spinner';

export default function ClientLayout({ children }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [kycGate, setKycGate] = useState('checking'); // checking | ok | required

  useEffect(() => {
    if (isLoading) return;
    if (!user) { router.replace('/login'); return; }
    if (user.role !== 'client') { router.replace('/login'); }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (isLoading || !user || user.role !== 'client') return;

    let cancelled = false;
    const onKycPage = pathname?.startsWith('/client/kyc');

    async function enforceKyc() {
      // Account waiting for KYC — only KYC pages allowed
      if (user.status === 'pending_kyc') {
        if (!cancelled) setKycGate('required');
        if (!onKycPage) router.replace('/client/kyc');
        return;
      }

      try {
        const res = await api.get('/api/v1/kyc/status');
        const status = res.data?.data?.status ?? res.data?.status;
        if (cancelled) return;
        if (status === 'APPROVED') {
          setKycGate('ok');
          return;
        }
        setKycGate('required');
        if (!onKycPage) router.replace('/client/kyc');
      } catch {
        if (cancelled) return;
        setKycGate('required');
        if (!onKycPage) router.replace('/client/kyc');
      }
    }

    enforceKyc();
    return () => { cancelled = true; };
  }, [user, isLoading, pathname, router]);

  if (isLoading || !user || user.role !== 'client') return null;

  if (kycGate === 'checking' && !pathname?.startsWith('/client/kyc')) {
    return (
      <DashboardLayout>
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      </DashboardLayout>
    );
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}
