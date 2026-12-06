'use client';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import Spinner from '../../../components/ui/Spinner';

export default function PaymentIntelligencePage() {
  const [rails, setRails] = useState(null);
  const [samples, setSamples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/api/v1/intelligence/payments/health');
      setSamples(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load rail health');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const refresh = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.post('/api/v1/intelligence/payments/refresh');
      setRails(data.rails || []);
      toast.success('Rail health refreshed (recommendation only)');
      await load();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Refresh failed');
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Spinner size="lg" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">A3 · Payment Intelligence</h1>
          <p className="text-sm text-gray-500">Rail health &amp; recommendations. No unilateral route switch or payout by AI.</p>
        </div>
        <button type="button" onClick={refresh} disabled={refreshing} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold disabled:opacity-50">
          {refreshing ? 'Refreshing…' : 'Refresh 24h metrics'}
        </button>
      </div>

      {rails && (
        <div className="grid md:grid-cols-2 gap-4">
          {rails.map((r) => (
            <div key={r.rail} className="bg-white border border-gray-200 rounded-xl p-4 space-y-1">
              <p className="font-semibold uppercase">{r.rail}</p>
              <p className="text-sm">Payout success: <strong>{r.payoutSuccessPct}%</strong></p>
              <p className="text-sm">Callback completeness: <strong>{r.callbackCompletenessPct}%</strong></p>
              <p className="text-sm">Avg credit latency: <strong>{r.avgCreditLatencyMs} ms</strong></p>
              <p className="text-xs text-gray-500">{r.recommendation}</p>
            </div>
          ))}
        </div>
      )}

      <section className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 font-semibold">Recent health samples</div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="px-4 py-2">Rail</th>
              <th className="px-4 py-2">Metric</th>
              <th className="px-4 py-2">Value</th>
              <th className="px-4 py-2">When</th>
            </tr>
          </thead>
          <tbody>
            {samples.slice(0, 40).map((s) => (
              <tr key={s.id} className="border-t border-gray-50">
                <td className="px-4 py-2">{s.rail}</td>
                <td className="px-4 py-2">{s.metric}</td>
                <td className="px-4 py-2">{Number(s.value).toFixed(2)}</td>
                <td className="px-4 py-2">{new Date(s.createdAt).toLocaleString()}</td>
              </tr>
            ))}
            {!samples.length && (
              <tr><td colSpan={4} className="px-4 py-6 text-gray-500">No samples yet — refresh metrics.</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
