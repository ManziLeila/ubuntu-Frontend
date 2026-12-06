'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import DashboardLayout from '../../components/layout/DashboardLayout';

const ALLOWED = new Set(['admin', 'ceo', 'finance', 'mlro', 'ops', 'tech']);

export default function IntelligenceLayout({ children }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user && !ALLOWED.has(user.role)) {
      router.replace('/');
    }
  }, [isLoading, user, router]);

  return <DashboardLayout title="Ubuntu Intelligence">{children}</DashboardLayout>;
}
