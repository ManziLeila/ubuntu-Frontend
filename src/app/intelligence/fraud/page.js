'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';

export default function FraudIntelligencePage() {
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);

  const runBatch = async () => {
    setRunning(true);
    try {
      const { data } = await api.post('/api/v1/intelligence/fraud/shadow-batch', { limit: 50 });
      setResult(data);
      toast.success(`Scored ${data.scored} transfers`);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Risk scan failed');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fraud risk</h1>
          <p className="text-sm text-gray-500">Scan recent transfers for unusual patterns and risk signals.</p>
        </div>
        <button type="button" onClick={runBatch} disabled={running} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold disabled:opacity-50">
          {running ? 'Scanning…' : 'Run risk scan'}
        </button>
      </div>

      {result && (
        <section className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 font-semibold">
            Results ({result.scored})
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="px-4 py-2">Transfer</th>
                <th className="px-4 py-2">Risk score</th>
                <th className="px-4 py-2">Signals</th>
              </tr>
            </thead>
            <tbody>
              {(result.results || []).map((r) => (
                <tr key={r.transferId} className="border-t border-gray-50">
                  <td className="px-4 py-2 font-mono text-xs">{r.transferId.slice(0, 8)}…</td>
                  <td className="px-4 py-2 font-bold">{r.shadowScore}</td>
                  <td className="px-4 py-2 text-xs">{(r.reasons || []).map((x) => x.code).join(', ') || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
