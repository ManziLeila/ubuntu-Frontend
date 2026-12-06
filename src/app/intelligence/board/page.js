'use client';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import Spinner from '../../../components/ui/Spinner';

const MODULE_NAMES = {
  A1: 'Settlement',
  A2: 'Compliance',
  A3: 'Payments',
  A4: 'Fraud risk',
  A5: 'Finance',
};

export default function BoardScorecardPage() {
  const [score, setScore] = useState(null);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [s, a] = await Promise.all([
        api.get('/api/v1/intelligence/board/scorecard'),
        api.get('/api/v1/intelligence/agents'),
      ]);
      setScore(s.data);
      setAgents(Array.isArray(a.data) ? a.data : []);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load scorecard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const setStatus = async (code, status) => {
    try {
      await api.post(`/api/v1/intelligence/agents/${code}/status`, { status });
      toast.success('Module status updated');
      load();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Status change failed');
    }
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Spinner size="lg" /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Management scorecard</h1>
        <p className="text-sm text-gray-500">Operational KPIs and module availability.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-2 text-sm">
        <p><strong>As of:</strong> {score?.asOf ? new Date(score.asOf).toLocaleString() : '—'}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div><p className="text-xs text-gray-500">Settlement breaks</p><p className="text-xl font-bold">{score?.settlementOpenExceptions}</p></div>
          <div><p className="text-xs text-gray-500">KYC pending</p><p className="text-xl font-bold">{score?.kycPending}</p></div>
          <div><p className="text-xs text-gray-500">Fraud open</p><p className="text-xl font-bold">{score?.fraudOpen}</p></div>
          <div><p className="text-xs text-gray-500">Completed 24h</p><p className="text-xl font-bold">{score?.completedTransfers24h}</p></div>
        </div>
      </div>

      <section className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 font-semibold">Module status</div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="px-4 py-2">Module</th>
              <th className="px-4 py-2">Version</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Controls</th>
            </tr>
          </thead>
          <tbody>
            {agents.map((a) => (
              <tr key={a.id} className="border-t border-gray-50">
                <td className="px-4 py-2">{MODULE_NAMES[a.agentCode] || a.name}</td>
                <td className="px-4 py-2">{a.version}</td>
                <td className="px-4 py-2 capitalize">{a.status === 'killed' ? 'Disabled' : a.status === 'shadow' ? 'Monitoring' : a.status}</td>
                <td className="px-4 py-2 space-x-2">
                  <button type="button" className="text-xs text-green-700" onClick={() => setStatus(a.agentCode, 'active')}>Enable</button>
                  <button type="button" className="text-xs text-amber-700" onClick={() => setStatus(a.agentCode, 'shadow')}>Monitor</button>
                  <button type="button" className="text-xs text-red-700" onClick={() => setStatus(a.agentCode, 'killed')}>Disable</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
