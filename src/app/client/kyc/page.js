'use client';
import { useState, useEffect, useCallback } from 'react';
import { FileText, ShieldCheck, CheckCircle, Clock, XCircle, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import { useSocket } from '../../../contexts/SocketContext';
import { useTheme } from '../../../contexts/ThemeContext';
import { useLang } from '../../../contexts/LanguageContext';
import Spinner from '../../../components/ui/Spinner';
import Badge from '../../../components/ui/Badge';

const COUNTRIES = [
  { value: 'RW', label: 'Rwanda' },
  { value: 'KE', label: 'Kenya' },
  { value: 'UG', label: 'Uganda' },
  { value: 'TZ', label: 'Tanzania' },
  { value: 'AE', label: 'United Arab Emirates' },
];

const DOCUMENT_TYPES = {
  RW: [{ value: 'national_id', label: 'National ID' }, { value: 'drivers_license', label: 'Driving Licence' }, { value: 'passport', label: 'Passport' }],
  KE: [{ value: 'national_id', label: 'National ID' }, { value: 'drivers_license', label: 'Driving Licence' }, { value: 'passport', label: 'Passport' }],
  UG: [{ value: 'national_id', label: 'National ID' }, { value: 'drivers_license', label: 'Driving Licence' }, { value: 'passport', label: 'Passport' }],
  TZ: [{ value: 'national_id', label: 'National ID' }, { value: 'drivers_license', label: 'Driving Licence' }, { value: 'passport', label: 'Passport' }],
  AE: [{ value: 'national_id', label: 'National ID' }, { value: 'drivers_license', label: 'Driving Licence' }, { value: 'passport', label: 'Passport' }],
};

const STATUS_CONFIG = {
  APPROVED: { icon: CheckCircle, color: '#16a34a', bg: 'rgba(22,163,74,.08)', badge: 'success', label: 'Verified' },
  UNDER_REVIEW: { icon: Clock, color: '#2563eb', bg: 'rgba(37,99,235,.08)', badge: 'info', label: 'Under Review' },
  PENDING: { icon: Clock, color: '#d97706', bg: 'rgba(217,119,6,.08)', badge: 'warning', label: 'Pending' },
  REJECTED: { icon: XCircle, color: '#dc2626', bg: 'rgba(220,38,38,.08)', badge: 'danger', label: 'Rejected' },
  REQUIRES_DOCS: { icon: AlertTriangle, color: '#d97706', bg: 'rgba(217,119,6,.08)', badge: 'warning', label: 'More Info Needed' },
};

function UploadBox({ label, icon: Icon, file, onChange, styles }) {
  return (
    <label style={{ display: 'block' }}>
      <span style={styles.label}>{label}</span>
      <div style={styles.uploadBox}>
        <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={e => onChange(e.target.files?.[0] || null)} style={{ display: 'none' }} />
        <div>
          <Icon size={24} style={{ margin: '0 auto 7px' }} />
          <div style={{ fontSize: 13, fontWeight: 800, color: file ? styles.uploadFileColor : styles.uploadPromptColor }}>{file ? file.name : 'Upload file'}</div>
          <div style={{ fontSize: 11, color: styles.uploadHintColor, marginTop: 3 }}>JPG, PNG, WebP, or PDF</div>
        </div>
      </div>
    </label>
  );
}

export default function KycPage() {
  const { socket } = useSocket();
  const { theme } = useTheme();
  const { t } = useLang();
  const styles = getKycStyles(theme === 'dark');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ country: 'RW', documentType: 'national_id', firstName: '', lastName: '', dateOfBirth: '', idNumber: '' });
  const [documentPhoto, setDocumentPhoto] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await api.get('/api/v1/kyc/status');
      setStatus(res.data.data ?? res.data);
    } catch {
      setStatus(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!socket) return;
    socket.on('kyc:updated', load);
    return () => socket.off('kyc:updated', load);
  }, [socket, load]);

  const setField = (key, value) => {
    setForm(prev => {
      const next = { ...prev, [key]: value };
      if (key === 'country') next.documentType = DOCUMENT_TYPES[value]?.[0]?.value || 'passport';
      return next;
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.country || !form.documentType || !form.firstName.trim() || !form.lastName.trim() || !form.dateOfBirth || !form.idNumber.trim()) {
      toast.error('Please complete all KYC fields.');
      return;
    }
    if (!documentPhoto) {
      toast.error('Upload a document photo or PDF.');
      return;
    }
    setSubmitting(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      data.append(form.documentType, documentPhoto);
      await api.post('/api/v1/kyc/documents', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('KYC submitted. Admin will review it soon.');
      await load();
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Could not submit KYC.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}><Spinner size="lg" /></div>;

  const kycStatus = status?.status;
  if (kycStatus === 'APPROVED' || kycStatus === 'UNDER_REVIEW') {
    const cfg = STATUS_CONFIG[kycStatus];
    const Icon = cfg.icon;
    const message =
      kycStatus === 'APPROVED'
        ? t.kyc_approved
        : t.kyc_under_review;
    const statusLabel = kycStatus === 'APPROVED' ? t.status_approved : t.status_under_review;

    return (
      <div style={{ maxWidth: 640 }}>
        <h1 style={styles.statusHeading}>{t.kyc_verification}</h1>
        <div style={{ ...styles.statusCard, background: cfg.bg, border: `1px solid ${cfg.color}40` }}>
          <Icon size={30} color={cfg.color} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <p style={styles.statusTitle}>{t.kyc_verification_status}</p>
              <Badge variant={cfg.badge}>{statusLabel}</Badge>
            </div>
            <p style={styles.statusMessage}>{message}</p>
          </div>
        </div>
      </div>
    );
  }

  const docs = DOCUMENT_TYPES[form.country] || DOCUMENT_TYPES.RW;
  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }}>
      <div style={styles.card}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: styles.headingColor, margin: 0 }}>{t.kyc_verification}</h1>
          <p style={{ fontSize: 14, color: styles.subtleText, marginTop: 8 }}>{t.kyc_submit_intro}</p>
        </div>

        {(kycStatus === 'REJECTED' || kycStatus === 'REQUIRES_DOCS') && (
          <div style={{ borderRadius: 10, padding: 14, background: '#fee2e2', color: '#991b1b', fontSize: 13, marginBottom: 22 }}>
            Your previous KYC was rejected. Reason: {status?.rejectionReason || status?.reviewNotes || 'Please upload clear photos and try again.'}
          </div>
        )}

        <form onSubmit={submit}>
          <div style={{ marginBottom: 14 }}>
            <label style={styles.label}>Country</label>
            <select value={form.country} onChange={e => setField('country', e.target.value)} style={styles.input}>{COUNTRIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}</select>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={styles.label}>Documents</label>
            <select value={form.documentType} onChange={e => setField('documentType', e.target.value)} style={styles.input}>{docs.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}</select>
          </div>
          <div style={styles.privacyNotice}>
            <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              Upload only one document: a driving licence, national ID, or passport.
              We use it only to verify your identity and do not keep it after verification is complete.
            </span>
          </div>
          <div style={{ marginBottom: 14 }}>
            <UploadBox label="Upload Document Photo" icon={FileText} file={documentPhoto} onChange={setDocumentPhoto} styles={styles} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 14 }}>
            <div><label style={styles.label}>First Name (As on Document)</label><input value={form.firstName} onChange={e => setField('firstName', e.target.value)} style={styles.input} /></div>
            <div><label style={styles.label}>Last Name</label><input value={form.lastName} onChange={e => setField('lastName', e.target.value)} style={styles.input} /></div>
          </div>
          <div style={{ marginBottom: 14 }}><label style={styles.label}>ID / Passport Number</label><input value={form.idNumber} onChange={e => setField('idNumber', e.target.value)} style={styles.input} /></div>
          <div style={{ marginBottom: 36 }}><label style={styles.label}>Date Of Birth</label><input type="date" value={form.dateOfBirth} onChange={e => setField('dateOfBirth', e.target.value)} style={styles.input} /></div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 18 }}>
            <button type="button" onClick={() => history.back()} style={styles.secondaryButton}>Cancel</button>
            <button type="submit" disabled={submitting} style={{ ...styles.primaryButton, opacity: submitting ? 0.7 : 1 }}>{submitting ? 'Submitting...' : 'Submit'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function getKycStyles(isDark) {
  return {
    card: {
      background: isDark ? 'linear-gradient(180deg, #162033 0%, #101827 100%)' : '#ffffff',
      border: isDark ? '1px solid rgba(251,191,36,.28)' : '1px solid #e5e7eb',
      borderRadius: 12,
      padding: '42px 56px',
      boxShadow: isDark ? '0 24px 70px rgba(0,0,0,.38)' : '0 20px 60px rgba(17,24,39,.12)',
      color: isDark ? '#f8fafc' : '#111827',
    },
    headingColor: isDark ? '#fbbf24' : '#b45309',
    subtleText: isDark ? '#d1d5db' : '#374151',
    statusHeading: {
      fontSize: 22,
      fontWeight: 800,
      color: isDark ? '#fef3c7' : '#111827',
      marginBottom: 24,
    },
    statusCard: {
      borderRadius: 16,
      padding: 28,
      display: 'flex',
      gap: 16,
      boxShadow: isDark ? '0 18px 45px rgba(0,0,0,.24)' : '0 12px 28px rgba(17,24,39,.08)',
    },
    statusTitle: {
      fontWeight: 800,
      color: isDark ? '#f8fafc' : '#111827',
      fontSize: 16,
      margin: 0,
    },
    statusMessage: {
      fontSize: 14,
      color: isDark ? '#d1d5db' : '#374151',
      margin: 0,
      lineHeight: 1.5,
    },
    label: {
      display: 'block',
      fontSize: 13,
      fontWeight: 900,
      color: isDark ? '#f8fafc' : '#1f2937',
      marginBottom: 7,
    },
    input: {
      width: '100%',
      padding: '13px 16px',
      borderRadius: 8,
      border: isDark ? '1px solid rgba(251,191,36,.34)' : '1px solid #9ca3af',
      background: isDark ? '#0b1220' : '#ffffff',
      color: isDark ? '#f8fafc' : '#111827',
      fontSize: 15,
      fontWeight: 700,
      outline: 'none',
      boxShadow: isDark ? '0 10px 24px rgba(0,0,0,.22)' : '0 8px 18px rgba(17,24,39,.06)',
      colorScheme: isDark ? 'dark' : 'light',
    },
    uploadBox: {
      minHeight: 104,
      border: isDark ? '1.5px dashed #f59e0b' : '1.5px dashed #d97706',
      borderRadius: 10,
      background: isDark ? 'rgba(245,158,11,.10)' : '#fffbeb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: isDark ? '#fbbf24' : '#b45309',
      cursor: 'pointer',
      textAlign: 'center',
      padding: 12,
    },
    uploadFileColor: isDark ? '#fef3c7' : '#111827',
    uploadPromptColor: isDark ? '#fbbf24' : '#7c4a16',
    uploadHintColor: isDark ? '#cbd5e1' : '#6b7280',
    privacyNotice: {
      display: 'flex',
      gap: 10,
      padding: '12px 14px',
      marginBottom: 14,
      borderRadius: 8,
      border: isDark ? '1px solid rgba(96,165,250,.38)' : '1px solid #bfdbfe',
      background: isDark ? 'rgba(30,64,175,.22)' : '#eff6ff',
      color: isDark ? '#dbeafe' : '#1e3a8a',
      fontSize: 13,
      fontWeight: 700,
      lineHeight: 1.45,
    },
    secondaryButton: {
      padding: '11px 24px',
      borderRadius: 6,
      border: isDark ? '1px solid rgba(203,213,225,.45)' : '1px solid #9ca3af',
      background: isDark ? '#111827' : '#ffffff',
      color: isDark ? '#f8fafc' : '#111827',
      fontWeight: 800,
    },
    primaryButton: {
      padding: '11px 28px',
      borderRadius: 6,
      border: 'none',
      background: isDark ? '#f59e0b' : '#c2410c',
      color: isDark ? '#111827' : '#ffffff',
      fontWeight: 900,
    },
  };
}
