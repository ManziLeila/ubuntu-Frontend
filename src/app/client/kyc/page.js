'use client';
import { useState, useEffect, useCallback } from 'react';
import { Camera, FileText, CheckCircle, Clock, XCircle, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../../lib/api';
import { useSocket } from '../../../contexts/SocketContext';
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
  RW: [{ value: 'national_id', label: 'National ID' }, { value: 'passport', label: 'Passport' }],
  KE: [{ value: 'national_id', label: 'National ID' }, { value: 'passport', label: 'Passport' }],
  UG: [{ value: 'national_id', label: 'National ID' }, { value: 'passport', label: 'Passport' }],
  TZ: [{ value: 'national_id', label: 'National ID' }, { value: 'passport', label: 'Passport' }],
  AE: [{ value: 'emirates_id', label: 'Emirates ID' }, { value: 'passport', label: 'Passport' }],
};

const STATUS_CONFIG = {
  APPROVED: { icon: CheckCircle, color: '#16a34a', bg: 'rgba(22,163,74,.08)', badge: 'success', label: 'Verified' },
  UNDER_REVIEW: { icon: Clock, color: '#2563eb', bg: 'rgba(37,99,235,.08)', badge: 'info', label: 'Under Review' },
  PENDING: { icon: Clock, color: '#d97706', bg: 'rgba(217,119,6,.08)', badge: 'warning', label: 'Pending' },
  REJECTED: { icon: XCircle, color: '#dc2626', bg: 'rgba(220,38,38,.08)', badge: 'danger', label: 'Rejected' },
  REQUIRES_DOCS: { icon: AlertTriangle, color: '#d97706', bg: 'rgba(217,119,6,.08)', badge: 'warning', label: 'More Info Needed' },
};

function UploadBox({ label, icon: Icon, file, onChange }) {
  return (
    <label style={{ display: 'block' }}>
      <span style={lightLabel}>{label}</span>
      <div style={uploadBoxStyle}>
        <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={e => onChange(e.target.files?.[0] || null)} style={{ display: 'none' }} />
        <div>
          <Icon size={24} style={{ margin: '0 auto 7px' }} />
          <div style={{ fontSize: 13, fontWeight: 700, color: file ? '#111827' : '#7c4a16' }}>{file ? file.name : 'Upload file'}</div>
          <div style={{ fontSize: 11, color: '#6b7280', marginTop: 3 }}>JPG, PNG, WebP, or PDF</div>
        </div>
      </div>
    </label>
  );
}

export default function KycPage() {
  const { socket } = useSocket();
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ country: 'RW', documentType: 'national_id', firstName: '', lastName: '', dateOfBirth: '', idNumber: '' });
  const [documentPhoto, setDocumentPhoto] = useState(null);
  const [personalPhoto, setPersonalPhoto] = useState(null);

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
    if (!documentPhoto || !personalPhoto) {
      toast.error('Upload both the document photo and personal photo.');
      return;
    }
    setSubmitting(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      data.append(form.documentType === 'passport' ? 'passport' : 'national_id', documentPhoto);
      data.append('document_photo', documentPhoto);
      data.append('personal_photo', personalPhoto);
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
    return (
      <div style={{ maxWidth: 640 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#f0e2c4', marginBottom: 24 }}>KYC Verification</h1>
        <div style={{ borderRadius: 16, padding: 28, background: cfg.bg, border: `1px solid ${cfg.color}30`, display: 'flex', gap: 16 }}>
          <Icon size={30} color={cfg.color} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}><p style={{ fontWeight: 700, color: '#f0e2c4', fontSize: 16, margin: 0 }}>Verification Status</p><Badge variant={cfg.badge}>{cfg.label}</Badge></div>
            <p style={{ fontSize: 14, color: 'rgba(245,240,232,.55)', margin: 0 }}>{kycStatus === 'APPROVED' ? 'Your identity is verified. You can now send money.' : 'Your KYC is under admin review. You will receive an email after approval or rejection.'}</p>
          </div>
        </div>
      </div>
    );
  }

  const docs = DOCUMENT_TYPES[form.country] || DOCUMENT_TYPES.RW;
  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }}>
      <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '42px 56px', boxShadow: '0 20px 60px rgba(17,24,39,.12)', color: '#111827' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: '#b45309', margin: 0 }}>KYC Verification</h1>
          <p style={{ fontSize: 14, color: '#374151', marginTop: 8 }}>Submit the following to initiate KYC process</p>
        </div>

        {(kycStatus === 'REJECTED' || kycStatus === 'REQUIRES_DOCS') && (
          <div style={{ borderRadius: 10, padding: 14, background: '#fee2e2', color: '#991b1b', fontSize: 13, marginBottom: 22 }}>
            Your previous KYC was rejected. Reason: {status?.rejectionReason || status?.reviewNotes || 'Please upload clear photos and try again.'}
          </div>
        )}

        <form onSubmit={submit}>
          <div style={{ marginBottom: 14 }}>
            <label style={lightLabel}>Country</label>
            <select value={form.country} onChange={e => setField('country', e.target.value)} style={lightInput}>{COUNTRIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}</select>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={lightLabel}>Documents</label>
            <select value={form.documentType} onChange={e => setField('documentType', e.target.value)} style={lightInput}>{docs.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}</select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 14 }}>
            <UploadBox label="Upload Document Photo" icon={FileText} file={documentPhoto} onChange={setDocumentPhoto} />
            <UploadBox label="Personal Photo" icon={Camera} file={personalPhoto} onChange={setPersonalPhoto} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 14 }}>
            <div><label style={lightLabel}>First Name (As on Document)</label><input value={form.firstName} onChange={e => setField('firstName', e.target.value)} style={lightInput} /></div>
            <div><label style={lightLabel}>Last Name</label><input value={form.lastName} onChange={e => setField('lastName', e.target.value)} style={lightInput} /></div>
          </div>
          <div style={{ marginBottom: 14 }}><label style={lightLabel}>ID / Passport Number</label><input value={form.idNumber} onChange={e => setField('idNumber', e.target.value)} style={lightInput} /></div>
          <div style={{ marginBottom: 36 }}><label style={lightLabel}>Date Of Birth</label><input type="date" value={form.dateOfBirth} onChange={e => setField('dateOfBirth', e.target.value)} style={lightInput} /></div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 18 }}>
            <button type="button" onClick={() => history.back()} style={secondaryButtonStyle}>Cancel</button>
            <button type="submit" disabled={submitting} style={{ ...primaryButtonStyle, opacity: submitting ? 0.7 : 1 }}>{submitting ? 'Submitting...' : 'Submit'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const lightLabel = { display: 'block', fontSize: 13, fontWeight: 800, color: '#1f2937', marginBottom: 7 };
const lightInput = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: 8,
  border: '1px solid #9ca3af',
  background: '#ffffff',
  color: '#111827',
  fontSize: 15,
  fontWeight: 600,
  outline: 'none',
  boxShadow: '0 8px 18px rgba(17,24,39,.06)',
};
const uploadBoxStyle = {
  minHeight: 104,
  border: '1.5px dashed #d97706',
  borderRadius: 10,
  background: '#fffbeb',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#b45309',
  cursor: 'pointer',
  textAlign: 'center',
  padding: 12,
};
const secondaryButtonStyle = {
  padding: '11px 24px',
  borderRadius: 6,
  border: '1px solid #9ca3af',
  background: '#ffffff',
  color: '#111827',
  fontWeight: 800,
};
const primaryButtonStyle = {
  padding: '11px 28px',
  borderRadius: 6,
  border: 'none',
  background: '#c2410c',
  color: '#ffffff',
  fontWeight: 900,
};
