'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { AlertTriangle, ArrowLeft, CheckCircle2, FileText, Image, XCircle } from 'lucide-react';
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

function titleize(value) {
  return String(value || '')
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatValue(value) {
  if (value == null || value === '') return '-';
  if (Array.isArray(value)) return value.length ? value.join(', ') : '-';
  if (typeof value === 'object') return JSON.stringify(value, null, 2);
  return String(value);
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
    return (
      <div className="h-64 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-xs text-gray-400">
        Loading document...
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
      <img src={objectUrl} alt={alt} className="mx-auto max-h-[520px] w-full object-contain" />
    </div>
  );
}

function FieldGrid({ title, data }) {
  const entries = Object.entries(data || {}).filter(([, value]) => value != null && value !== '');
  if (!entries.length) return null;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {entries.map(([key, value]) => (
          <div key={key} className="rounded-lg bg-gray-50 border border-gray-100 px-3 py-2">
            <p className="text-[11px] font-semibold uppercase text-gray-500">{titleize(key)}</p>
            <p className="mt-1 text-sm font-semibold text-gray-900 whitespace-pre-wrap break-words">{formatValue(value)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function OcrPanel({ ocr }) {
  if (!ocr) return null;
  const { submitted, extracted, providerCheck, warnings, ...rest } = ocr;

  return (
    <div className="space-y-3">
      <FieldGrid title="Submitted Details" data={submitted} />
      <FieldGrid title="Extracted Details" data={extracted} />
      <FieldGrid title="Provider Check" data={providerCheck} />
      <FieldGrid title="Other OCR Data" data={{ ...rest, warnings }} />
    </div>
  );
}

export default function AdminKycReviewPage() {
  const { id } = useParams();
  const router = useRouter();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    api.get(`/api/v1/kyc/admin/applications/${id}`)
      .then((r) => {
        const payload = r.data.data ?? r.data;
        setApp(payload.application ? { ...payload.application, documents: payload.documents ?? [] } : payload);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const onReview = async (data, forcedDecision) => {
    const decision = forcedDecision || data.decision;
    setSubmitting(true);
    try {
      await api.post(`/api/v1/kyc/admin/applications/${id}/review`, {
        ...data,
        decision,
      });
      toast.success(`Application ${decision.toLowerCase().replace('_', ' ')}.`);
      router.push('/admin/kyc');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;
  if (!app) return <div className="text-center py-16 text-gray-400">Application not found.</div>;

  const docs = app.documents ?? [];
  const displayDocStatus = () => {
    if (app.status === 'APPROVED') return 'APPROVED';
    if (app.status === 'REJECTED') return 'REJECTED';
    if (app.status === 'REQUIRES_DOCS') return 'REQUIRES_DOCS';
    return 'PENDING REVIEW';
  };
  const displayDocBadge = () => {
    const status = displayDocStatus();
    if (status === 'APPROVED') return 'success';
    if (status === 'REJECTED') return 'danger';
    if (status === 'REQUIRES_DOCS') return 'warning';
    return 'info';
  };

  const alreadyReviewed = ['APPROVED', 'REJECTED'].includes(app.status);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={() => router.back()} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">KYC Review - {app.user?.name}</h1>
          <div className="mt-1 flex items-center gap-2">
            <Badge variant={STATUS_BADGE[app.status] ?? 'default'}>{app.status}</Badge>
            <span className="text-xs text-gray-500">{app.user?.email}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.15fr)_420px] gap-6">
        <div className="space-y-5">
          <section className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-semibold text-gray-900 mb-4">Applicant Info</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {[
                ['Name', app.user?.name],
                ['Email', app.user?.email],
                ['Phone', app.user?.msisdn ?? '-'],
                ['Country', app.user?.country ?? '-'],
                ['Risk Score', app.riskScore ?? '-'],
                ['Overall', app.overallResult ?? '-'],
              ].map(([key, value]) => (
                <div key={key} className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">{key}</p>
                  <p className="font-semibold text-gray-900 break-words">{value}</p>
                </div>
              ))}
            </div>
          </section>

          {docs.map((doc) => {
            const ocr = parseOcr(doc.ocrData);
            const isImg = doc.mimeType?.startsWith('image/');
            return (
              <section key={doc.id} className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {isImg ? <Image className="w-4 h-4 text-gray-500" /> : <FileText className="w-4 h-4 text-gray-500" />}
                    <span className="text-base font-semibold capitalize text-gray-900">{doc.type?.replaceAll('_', ' ')}</span>
                  </div>
                  <Badge variant={displayDocBadge()} size="sm">
                    {displayDocStatus()}
                  </Badge>
                </div>

                {isImg && (
                  doc.fileUrl?.startsWith('/uploads/')
                    ? <AuthenticatedImage src={doc.fileUrl} alt={doc.type} />
                    : <p className="text-xs text-gray-400">File removed after review or unavailable.</p>
                )}

                {doc.faceMatchScore != null && (
                  <div className="rounded-xl border border-gray-200 bg-white p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-900">Face match score</p>
                      <p className="text-sm font-bold text-gray-900">{(doc.faceMatchScore * 100).toFixed(0)}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${doc.faceMatchScore >= 0.8 ? 'bg-green-500' : doc.faceMatchScore >= 0.5 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${doc.faceMatchScore * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <OcrPanel ocr={ocr} />
              </section>
            );
          })}
        </div>

        <aside className="bg-white rounded-xl border border-gray-200 p-5 space-y-5 h-fit xl:sticky xl:top-24">
          <div>
            <h2 className="font-semibold text-gray-900">Review Decision</h2>
            <p className="mt-1 text-xs text-gray-500">Approve the client, reject with a reason, or request clearer documents.</p>
          </div>

          {alreadyReviewed ? (
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
              This application has already been reviewed.<br />
              <span className="font-medium">Decision: {app.status}</span>
              {app.rejectionReason && <p className="mt-1">Reason: {app.rejectionReason}</p>}
              {app.reviewNotes && <p className="mt-1">{app.reviewNotes}</p>}
            </div>
          ) : (
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Review notes</label>
                <textarea
                  {...register('reviewNotes')}
                  rows={4}
                  placeholder="Internal notes, document observations, or next steps..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rejection reason <span className="text-gray-400">(required when rejecting)</span>
                </label>
                <input
                  {...register('rejectionReason')}
                  placeholder="e.g. Document expired or information does not match"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                {errors.rejectionReason && <p className="mt-0.5 text-xs text-red-500">{errors.rejectionReason.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSubmit((data) => onReview(data, 'APPROVED'))}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Approve
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSubmit((data) => {
                    if (!data.rejectionReason?.trim()) {
                      toast.error('Rejection reason is required.');
                      return;
                    }
                    onReview(data, 'REJECTED');
                  })}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit((data) => onReview(data, 'REQUIRES_DOCS'))}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800 hover:bg-amber-100 disabled:opacity-60"
              >
                <AlertTriangle className="w-4 h-4" />
                Request more documents
              </button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
