'use client';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import Spinner from '../../../components/ui/Spinner';

export default function SettlementIntelligencePage() {
  const [kpis, setKpis] = useState(null);
  const [matches, setMatches] = useState([]);
  const [exceptions, setExceptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);

  const load = useCallback(async () => {
    try {
      const [k, m, e] = await Promise.all([
        api.get('/api/v1/intelligence/settlement/kpis'),
        api.get('/api/v1/intelligence/settlement/matches'),
        api.get('/api/v1/intelligence/settlement/exceptions?status=OPEN'),
      ]);
      setKpis(k.data);
      setMatches(Array.isArray(m.data) ? m.data : []);
      setExceptions(Array.isArray(e.data) ? e.data : []);
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to load settlement data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const runBatch = async () => {
    setRunning(true);
    try {
      const { data } = await api.post('/api/v1/intelligence/settlement/run');
      toast.success(`Scanned ${data.scanned}: ${data.matched} matches, ${data.exceptions} exceptions`);
      await load();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Run failed');
    } finally {
      setRunning(false);
    }
  };

  const reviewMatch = async (id, status) => {
    try {
      await api.post(`/api/v1/intelligence/settlement/matches/${id}/review`, { status });
      toast.success(`Match ${status.toLowerCase()}`);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Review failed');
    }
  };

  const resolveException = async (id) => {
    const resolution = window.prompt('Resolution note (Finance/Ops sign-off):');
    if (!resolution) return;
    try {
      await api.post(`/api/v1/intelligence/settlement/exceptions/${id}/resolve`, { resolution });
      toast.success('Exception resolved');
      load();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Resolve failed');
    }
  };

  if (loading) return <div className="flex justify-center h-64 items-center"><Spinner size="lg" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">A1 · Settlement Intelligence</h1>
          <p className="text-sm text-gray-500">Exact match first. No autonomous ledger posting or payment release.</p>
        </div>
        <button
          type="button"
          onClick={runBatch}
          disabled={running}
          className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold disabled:opacity-50"
        >
          {running ? 'Running…' : 'Run matching batch'}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-500">Proposed matches</p>
          <p className="text-xl font-bold">{kpis?.proposedMatches ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-500">Accepted</p>
          <p className="text-xl font-bold">{kpis?.acceptedMatches ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-500">Open exceptions</p>
          <p className="text-xl font-bold">{kpis?.openExceptions ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-500">Coverage</p>
          <p className="text-xl font-bold">{kpis?.autoMatchCoveragePct ?? 0}%</p>
          <p className="text-[11px] text-gray-400 mt-1">{kpis?.precisionTarget}</p>
        </div>
      </div>

      <section className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 font-semibold">Proposed matches</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="px-4 py-2">URC</th>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">Confidence</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {matches.slice(0, 30).map((m) => (
                <tr key={m.id} className="border-t border-gray-50">
                  <td className="px-4 py-2 font-mono">{m.urc}</td>
                  <td className="px-4 py-2">{m.matchType}</td>
                  <td className="px-4 py-2">{Number(m.confidence).toFixed(2)}</td>
                  <td className="px-4 py-2">{m.status}</td>
                  <td className="px-4 py-2 space-x-2">
                    {m.status === 'PROPOSED' && (
                      <>
                        <button type="button" className="text-green-700 text-xs" onClick={() => reviewMatch(m.id, 'ACCEPTED')}>Accept</button>
                        <button type="button" className="text-red-700 text-xs" onClick={() => reviewMatch(m.id, 'REJECTED')}>Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {!matches.length && (
                <tr><td colSpan={5} className="px-4 py-6 text-gray-500">No matches yet — run a batch.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 font-semibold">Open exceptions</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="px-4 py-2">URC</th>
                <th className="px-4 py-2">Break</th>
                <th className="px-4 py-2">Severity</th>
                <th className="px-4 py-2">Opened</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {exceptions.map((ex) => (
                <tr key={ex.id} className="border-t border-gray-50">
                  <td className="px-4 py-2 font-mono">{ex.urc}</td>
                  <td className="px-4 py-2">{ex.breakType}</td>
                  <td className="px-4 py-2">{ex.severity}</td>
                  <td className="px-4 py-2">{ex.openedAt ? new Date(ex.openedAt).toLocaleString() : '—'}</td>
                  <td className="px-4 py-2">
                    <button type="button" className="text-brand-600 text-xs" onClick={() => resolveException(ex.id)}>Resolve</button>
                  </td>
                </tr>
              ))}
              {!exceptions.length && (
                <tr><td colSpan={5} className="px-4 py-6 text-gray-500">No open exceptions.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
