'use client';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import Spinner from '../../../components/ui/Spinner';

export default function ComplianceIntelligencePage() {
  const [queue, setQueue] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/api/v1/intelligence/compliance/workqueue');
      setQueue(data);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load workqueue');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const summarise = async (id) => {
    try {
      const { data } = await api.post(`/api/v1/intelligence/compliance/kyc/${id}/summarise`);
      setSummary(data);
      toast.success('Draft summary ready — MLRO must decide');
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Summarise failed');
    }
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Spinner size="lg" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">A2 · Compliance Intelligence</h1>
        <p className="text-sm text-gray-500">Drafts &amp; triage only. No KYC approval, sanctions clearance, or STR filing by AI.</p>
      </div>

      <section className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 font-semibold">Pending KYC</div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="px-4 py-2">Applicant</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Risk</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {(queue?.pendingKyc || []).map((k) => (
              <tr key={k.id} className="border-t border-gray-50">
                <td className="px-4 py-2">{k.user?.name}<div className="text-xs text-gray-400">{k.user?.email}</div></td>
                <td className="px-4 py-2">{k.status}</td>
                <td className="px-4 py-2">{k.riskLevel} ({k.riskScore})</td>
                <td className="px-4 py-2">
                  <button type="button" className="text-brand-600 text-xs" onClick={() => summarise(k.id)}>AI summarise</button>
                </td>
              </tr>
            ))}
            {!queue?.pendingKyc?.length && (
              <tr><td colSpan={4} className="px-4 py-6 text-gray-500">No pending KYC cases.</td></tr>
            )}
          </tbody>
        </table>
      </section>

      {summary && (
        <section className="bg-white border border-gray-200 rounded-xl p-4 space-y-2">
          <h2 className="font-semibold text-gray-900">Draft case summary</h2>
          <p className="text-sm text-gray-600">{summary.summary?.draftNarrative}</p>
          <pre className="text-xs overflow-auto bg-gray-50 p-3 rounded-lg max-h-64">
            {JSON.stringify(summary.summary, null, 2)}
          </pre>
        </section>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        <section className="bg-white border border-gray-200 rounded-xl p-4">
          <h2 className="font-semibold mb-2">Open fraud alerts</h2>
          <p className="text-2xl font-bold">{queue?.openFraud?.length ?? 0}</p>
        </section>
        <section className="bg-white border border-gray-200 rounded-xl p-4">
          <h2 className="font-semibold mb-2">Flagged AML</h2>
          <p className="text-2xl font-bold">{queue?.flaggedAml?.length ?? 0}</p>
        </section>
      </div>
    </div>
  );
}
