'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { ArrowLeft, FileText, Image, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../../lib/api';
import Badge from '../../../../components/ui/Badge';
import Spinner from '../../../../components/ui/Spinner';

const STATUS_BADGE = {
  APPROVED: 'success',
  UNDER_REVIEW: 'info',
  REJECTED: 'danger',
  PENDING: 'warning',
  REQUIRES_DOCS: 'warning',
};

function parseOcr(value) {
  if (!value) return null;
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function AuthenticatedImage({ src, alt }) {
  const [objectUrl, setObjectUrl] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!src?.startsWith('/uploads/')) return undefined;
    let live = true;
    let nextUrl = null;

    api.get(src, { responseType: 'blob' })
      .then((res) => {
        if (!live) return;
        nextUrl = URL.createObjectURL(res.data);
        setObjectUrl(nextUrl);
      })
      .catch(() => {
        if (live) setFailed(true);
      });

    return () => {
      live = false;
      if (nextUrl) URL.revokeObjectURL(nextUrl);
    };
  }, [src]);

  if (failed) {
    return <p className="text-xs text-red-500">Could not load document preview.</p>;
  }

  if (!objectUrl) {
    return <div className="h-28 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-xs text-gray-400">Loading document...</div>;
  }

  return <img src={objectUrl} alt={alt} className="w-full rounded-lg border border-gray-100 max-h-64 object-contain bg-gray-50" />;
}

export default function AdminKycReviewPage() {
  const { id } = useParams();
  const router = useRouter();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const decision = watch('decision');

  useEffect(() => {
    api.get(`/api/v1/kyc/admin/applications/${id}`)
      .then((r) => {
        const payload = r.data.data ?? r.data;
        setApp(payload.application ? { ...payload.application, documents: payload.documents ?? [] } : payload);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const onReview = async (data) => {
    setSubmitting(true);
    try {
      await api.post(`/api/v1/kyc/admin/applications/${id}/review`, data);
      toast.success(`Application ${data.decision.toLowerCase()}.`);
      router.push('/admin/kyc');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const onDelete = async () => {
    if (!window.confirm('Delete this KYC application and its uploaded documents?')) return;
    setDeleting(true);
    try {
      await api.delete(`/api/v1/kyc/admin/applications/${id}`);
      toast.success('KYC application deleted.');
      router.push('/admin/kyc');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Could not delete application.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;
  if (!app) return <div className="text-center py-16 text-gray-400">Application not found.</div>;

  const docs = app.documents ?? [];
  const displayDocStatus = (doc) => {
    if (app.status === 'APPROVED') return 'APPROVED';
    if (app.status === 'REJECTED') return 'REJECTED';
    if (app.status === 'REQUIRES_DOCS') return 'REQUIRES_DOCS';
    return 'PENDING REVIEW';
  };
  const displayDocBadge = (doc) => {
    const status = displayDocStatus(doc);
    if (status === 'APPROVED') return 'success';
    if (status === 'REJECTED') return 'danger';
    if (status === 'REQUIRES_DOCS') return 'warning';
    return 'info';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">KYC Review - {app.user?.name}</h1>
          <Badge variant={STATUS_BADGE[app.status] ?? 'default'}>{app.status}</Badge>
        </div>
        <button
          onClick={onDelete}
          disabled={deleting}
          className="ml-auto inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold disabled:opacity-60"
        >
          <Trash2 className="w-4 h-4" />
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
            <h2 className="font-semibold text-gray-900">Applicant Info</h2>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ['Name', app.user?.name],
                ['Email', app.user?.email],
                ['Phone', app.user?.msisdn ?? '-'],
                ['Country', app.user?.country ?? '-'],
                ['Risk Score', app.riskScore ?? '-'],
                ['Overall', app.overallResult ?? '-'],
              ].map(([key, value]) => (
                <div key={key}>
                  <p className="text-xs text-gray-500">{key}</p>
                  <p className="font-medium text-gray-900">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {docs.map((doc) => {
            const ocr = parseOcr(doc.ocrData);
            const isImg = doc.mimeType?.startsWith('image/');
            return (
              <div key={doc.id} className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isImg ? <Image className="w-4 h-4 text-gray-500" /> : <FileText className="w-4 h-4 text-gray-500" />}
                    <span className="text-sm font-medium capitalize">{doc.type?.replaceAll('_', ' ')}</span>
                  </div>
                  <Badge variant={displayDocBadge(doc)} size="sm">
                    {displayDocStatus(doc)}
                  </Badge>
                </div>
                {isImg && (
                  doc.fileUrl?.startsWith('/uploads/')
                    ? <AuthenticatedImage src={doc.fileUrl} alt={doc.type} />
                    : <p className="text-xs text-gray-400">File removed after review or unavailable.</p>
                )}
                {doc.faceMatchScore != null && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Face match score</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${doc.faceMatchScore >= 0.8 ? 'bg-green-500' : doc.faceMatchScore >= 0.5 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${doc.faceMatchScore * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-right text-gray-600 mt-0.5">{(doc.faceMatchScore * 100).toFixed(0)}%</p>
                  </div>
                )}
                {ocr && (
                  <div className="bg-gray-50 rounded-lg p-3 text-xs space-y-1">
                    <p className="font-medium text-gray-700 mb-1">OCR Data</p>
                    {Object.entries(ocr).map(([key, value]) => (
                      <div key={key} className="flex justify-between gap-3">
                        <span className="text-gray-500 capitalize">{key.replace('_', ' ')}</span>
                        <span className="font-medium text-right whitespace-pre-wrap">{typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-5 h-fit">
          <h2 className="font-semibold text-gray-900">Review Decision</h2>
          {['APPROVED', 'REJECTED'].includes(app.status) ? (
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
              This application has already been reviewed.<br />
              <span className="font-medium">Decision: {app.status}</span>
              {app.rejectionReason && <p className="mt-1">Reason: {app.rejectionReason}</p>}
              {app.reviewNotes && <p className="mt-1">{app.reviewNotes}</p>}
            </div>
          ) : (
            <form onSubmit={handleSubmit(onReview)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Decision</label>
                <select {...register('decision', { required: true })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                  <option value="">Select decision...</option>
                  <option value="APPROVED">Approve</option>
                  <option value="REJECTED">Reject</option>
                  <option value="REQUIRES_DOCS">Requires More Docs</option>
                </select>
                {errors.decision && <p className="mt-0.5 text-xs text-red-500">Required</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  {...register('reviewNotes')}
                  rows={3}
                  placeholder="Internal review notes..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rejection reason <span className="text-gray-400">(required if rejecting)</span>
                </label>
                <input
                  {...register('rejectionReason', {
                    validate: (value) => decision !== 'REJECTED' || value?.trim() || 'Rejection reason is required',
                  })}
                  placeholder="e.g. Document expired"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                {errors.rejectionReason && <p className="mt-0.5 text-xs text-red-500">{errors.rejectionReason.message}</p>}
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-semibold rounded-xl text-sm transition"
              >
                {submitting ? 'Submitting...' : 'Submit Decision'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
