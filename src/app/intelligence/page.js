'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Brain, Shield, Activity, AlertTriangle, Landmark, GitMerge } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../lib/api';
import Spinner from '../../components/ui/Spinner';

const AGENT_LINKS = {
  A1: { href: '/intelligence/settlement', icon: GitMerge, label: 'Settlement' },
  A2: { href: '/intelligence/compliance', icon: Shield, label: 'Compliance' },
  A3: { href: '/intelligence/payments', icon: Activity, label: 'Payments' },
  A4: { href: '/intelligence/fraud', icon: AlertTriangle, label: 'Fraud' },
  A5: { href: '/intelligence/finance', icon: Landmark, label: 'Finance' },
};

export default function IntelligenceOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data: res } = await api.get('/api/v1/intelligence/overview');
      setData(res);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load Ubuntu Intelligence');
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
          <h1 className="text-2xl font-bold text-gray-900">Ubuntu Intelligence™</h1>
        </div>
        <p className="text-sm text-gray-500">
          AI operating &amp; control layer — Settlement first. Agents propose; humans decide.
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
          <p className="text-xs text-gray-500">Auto-match coverage</p>
          <p className="text-2xl font-bold text-gray-900">{kpis.autoMatchCoveragePct ?? 0}%</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 text-sm text-gray-600 space-y-1">
        <p><strong>Sequence:</strong> {data?.sequence}</p>
        <p>{score.regulatoryNote}</p>
        <p>{score.budgetNote}</p>
        <Link href="/intelligence/board" className="text-brand-600 hover:underline text-sm">Board scorecard →</Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((a) => {
          const meta = AGENT_LINKS[a.agentCode] || { href: '/intelligence', icon: Brain, label: a.name };
          const Icon = meta.icon;
          return (
            <Link
              key={`${a.agentCode}-${a.version}`}
              href={meta.href}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-brand-600 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-brand-600" />
                  <div>
                    <p className="font-semibold text-gray-900">{a.agentCode} · {a.name}</p>
                    <p className="text-xs text-gray-500">v{a.version}</p>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-brand-100 text-brand-700 uppercase">{a.status}</span>
              </div>
              <p className="text-sm text-gray-500 mt-3 line-clamp-2">{a.description}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
