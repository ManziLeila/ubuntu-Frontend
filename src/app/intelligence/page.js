'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Brain, Shield, Activity, AlertTriangle, Landmark, GitMerge } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../lib/api';
import Spinner from '../../components/ui/Spinner';

const MODULE_LINKS = {
  A1: { href: '/intelligence/settlement', icon: GitMerge, label: 'Settlement', blurb: 'Reconcile collections, ledger entries, and payout confirmations.' },
  A2: { href: '/intelligence/compliance', icon: Shield, label: 'Compliance', blurb: 'Review KYC cases, screening results, and open compliance work.' },
  A3: { href: '/intelligence/payments', icon: Activity, label: 'Payments', blurb: 'Monitor payout rails, callbacks, and service health.' },
  A4: { href: '/intelligence/fraud', icon: AlertTriangle, label: 'Fraud risk', blurb: 'Review transaction risk scores and open fraud alerts.' },
  A5: { href: '/intelligence/finance', icon: Landmark, label: 'Finance', blurb: 'Track fees, volume, and unit economics for the corridor.' },
};

export default function IntelligenceOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data: res } = await api.get('/api/v1/intelligence/overview');
      setData(res);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load operations overview');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Spinner size="lg" /></div>;
  }

  const agents = data?.agents || [];
  const score = data?.scorecard || {};
  const kpis = data?.settlementKpis || {};

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Brain className="w-6 h-6 text-brand-600" />
          <h1 className="text-2xl font-bold text-gray-900">Operations Centre</h1>
        </div>
        <p className="text-sm text-gray-500">
          Settlement, compliance, payments, fraud, and finance tools for the remittance corridor.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Open settlement breaks</p>
          <p className="text-2xl font-bold text-gray-900">{score.settlementOpenExceptions ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Pending KYC</p>
          <p className="text-2xl font-bold text-gray-900">{score.kycPending ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Open fraud alerts</p>
          <p className="text-2xl font-bold text-gray-900">{score.fraudOpen ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">Match coverage</p>
          <p className="text-2xl font-bold text-gray-900">{kpis.autoMatchCoveragePct ?? 0}%</p>
        </div>
      </div>

      <div className="flex justify-end">
        <Link href="/intelligence/board" className="text-brand-600 hover:underline text-sm">
          Management scorecard →
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((a) => {
          const meta = MODULE_LINKS[a.agentCode] || { href: '/intelligence', icon: Brain, label: a.name, blurb: a.description };
          const Icon = meta.icon;
          const statusLabel = a.status === 'active' ? 'Active' : a.status === 'shadow' ? 'Monitoring' : a.status === 'killed' ? 'Disabled' : a.status;
          return (
            <Link
              key={`${a.agentCode}-${a.version}`}
              href={meta.href}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-brand-600 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-brand-600" />
                  <p className="font-semibold text-gray-900">{meta.label}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-brand-100 text-brand-700">{statusLabel}</span>
              </div>
              <p className="text-sm text-gray-500 mt-3">{meta.blurb}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
