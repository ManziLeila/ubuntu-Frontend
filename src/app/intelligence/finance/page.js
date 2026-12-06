'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';

export default function FinanceIntelligencePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data: res } = await api.get('/api/v1/intelligence/finance/unit-economics?days=30');
      setData(res);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load unit economics');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">A5 · Financial Intelligence</h1>
          <p className="text-sm text-gray-500">Deterministic metrics + narrative. No journals, pricing changes, or liquidity moves by AI.</p>
        </div>
        <button type="button" onClick={load} disabled={loading} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold disabled:opacity-50">
          {loading ? 'Computing…' : 'Compute 30-day economics'}
        </button>
      </div>

      {data && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(data.metrics || {})
              .filter(([k]) => !['periodDays'].includes(k))
              .slice(0, 8)
              .map(([k, v]) => (
                <div key={k} className="bg-white border border-gray-200 rounded-xl p-4">
                  <p className="text-xs text-gray-500">{k}</p>
                  <p className="text-lg font-bold break-all">{String(v)}</p>
                </div>
              ))}
          </div>
          <section className="bg-white border border-gray-200 rounded-xl p-4">
            <h2 className="font-semibold mb-2">AI narrative (proposal)</h2>
            <p className="text-sm text-gray-600">{data.narrative}</p>
            <p className="text-xs text-gray-400 mt-2">Proposal ID: {data.proposalId}</p>
          </section>
        </>
      )}
    </div>
  );
}
