'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';

const METRIC_LABELS = {
  transferCount: 'Transfers',
  completedCount: 'Completed',
  sendVolume: 'Send volume',
  feeIncome: 'Fee income',
  avgFee: 'Average fee',
  estimatedCostPerTransfer: 'Est. cost / transfer',
  allInCustomerCostPct: 'Customer cost %',
  contributionMarginEstimate: 'Contribution margin',
  customerCostTarget: 'Cost target',
};

export default function FinanceIntelligencePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data: res } = await api.get('/api/v1/intelligence/finance/unit-economics?days=30');
      setData(res);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load finance report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finance</h1>
          <p className="text-sm text-gray-500">Corridor volume, fees, and unit economics for the last 30 days.</p>
        </div>
        <button type="button" onClick={load} disabled={loading} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold disabled:opacity-50">
          {loading ? 'Loading…' : 'Generate report'}
        </button>
      </div>

      {data && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(data.metrics || {})
              .filter(([k]) => !['periodDays', 'customerCostTarget'].includes(k))
              .slice(0, 8)
              .map(([k, v]) => (
                <div key={k} className="bg-white border border-gray-200 rounded-xl p-4">
                  <p className="text-xs text-gray-500">{METRIC_LABELS[k] || k}</p>
                  <p className="text-lg font-bold break-all">{String(v)}</p>
                </div>
              ))}
          </div>
          {data.narrative && (
            <section className="bg-white border border-gray-200 rounded-xl p-4">
              <h2 className="font-semibold mb-2">Summary</h2>
              <p className="text-sm text-gray-600">{data.narrative}</p>
            </section>
          )}
        </>
      )}
    </div>
  );
}
