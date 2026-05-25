'use client';

import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import LogoBadge from '../../components/brand/LogoBadge';
import Footer from '../../components/layout/Footer';

const CONTACT_INFO = {
  phoneDisplay: '250785914985',
  phoneHref: '+250785914985',
  email: 'ubuntuexchange7@gmail.com',
  address: 'KN 117 st, Agatare, Agatare, Nyarugenge, Nyarugenge, Umujyi wa Kigali',
  hours: 'Monday to Friday, 8:00 AM - 6:00 PM',
};

const colors = {
  bg: '#f8fafc',
  ink: '#162140',
  muted: '#4A5A80',
  gold: '#B89040',
  gold2: '#C9A020',
  pale: '#F0E4BC',
  border: 'rgba(22,33,64,.1)',
};

export default function ContactPage() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`;

  return (
    <div style={{ minHeight: '100vh', background: colors.bg, color: colors.ink, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <style>{`
        .contact-shell { max-width: 1120px; margin: 0 auto; padding: 30px 24px 90px; }
        .contact-nav { height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
        .contact-card { border-radius: 26px; overflow: hidden; background: #fff; border: 1px solid ${colors.border}; box-shadow: 0 18px 60px rgba(22,33,64,.1); }
        .contact-grid { display: grid; grid-template-columns: minmax(0,.95fr) minmax(340px,1.05fr); }
        .contact-pad { padding: 44px 38px; }
        .contact-action-row { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; }
        @media (max-width: 820px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-pad { padding: 32px 24px; }
        }
        @media (max-width: 480px) {
          .contact-shell { padding: 22px 16px 72px; }
          .contact-card { border-radius: 20px; }
          .contact-action-row a { width: 100%; justify-content: center; }
        }
      `}</style>

      <main className="contact-shell">
        <nav className="contact-nav">
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: colors.ink, textDecoration: 'none', fontWeight: 800 }}>
            <LogoBadge size={42} gold={colors.gold} />
            <span>Ubuntu International Exchange Ltd</span>
          </Link>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: colors.gold, textDecoration: 'none', fontWeight: 800 }}>
            <ArrowLeft size={16} /> Home
          </Link>
        </nav>

        <section className="contact-card">
          <div className="contact-grid">
            <div className="contact-pad" style={{ background: '#f8fafc', borderRight: `1px solid ${colors.border}` }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: colors.gold, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14 }}>Contact</div>
              <h1 style={{ fontSize: 'clamp(32px,5vw,54px)', lineHeight: 1.05, margin: '0 0 18px', fontWeight: 900 }}>
                Contact Ubuntu International Exchange Ltd
              </h1>
              <p style={{ fontSize: 17, lineHeight: 1.75, color: colors.muted, margin: '0 0 28px' }}>
                Reach our Kigali office for money transfer support, agent onboarding, rates, compliance questions, and account verification assistance.
              </p>

              <div style={{ display: 'grid', gap: 13 }}>
                {[
                  'Money transfer and payout assistance',
                  'Agent application and onboarding support',
                  'KYC, AML, and account verification guidance',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: colors.muted, fontSize: 15, fontWeight: 700 }}>
                    <CheckCircle2 size={18} style={{ color: colors.gold, flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 30, padding: 20, borderRadius: 18, background: colors.pale, border: '1px solid rgba(184,144,64,.28)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: colors.gold, fontWeight: 900, marginBottom: 7 }}>
                  <Clock size={18} />
                  <span>Office hours</span>
                </div>
                <p style={{ margin: 0, color: colors.muted, lineHeight: 1.65, fontSize: 14 }}>{CONTACT_INFO.hours}</p>
              </div>
            </div>

            <div className="contact-pad" style={{ display: 'grid', gap: 16, alignContent: 'center' }}>
              {[
                { icon: Phone, label: 'Telephone', value: CONTACT_INFO.phoneDisplay, href: `tel:${CONTACT_INFO.phoneHref}` },
                { icon: Mail, label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
                { icon: MapPin, label: 'Office address', value: CONTACT_INFO.address, href: mapHref },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} target={label === 'Office address' ? '_blank' : undefined} rel={label === 'Office address' ? 'noreferrer' : undefined} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: 20, borderRadius: 18, border: `1px solid ${colors.border}`, background: '#fff', color: colors.ink, textDecoration: 'none' }}>
                  <span style={{ width: 44, height: 44, borderRadius: 14, background: colors.pale, color: colors.gold, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={19} />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span style={{ display: 'block', fontSize: 12, color: colors.muted, fontWeight: 900, letterSpacing: '.08em', textTransform: 'uppercase' }}>{label}</span>
                    <span style={{ display: 'block', marginTop: 5, fontSize: 17, fontWeight: 900, lineHeight: 1.45, wordBreak: 'break-word' }}>{value}</span>
                  </span>
                </a>
              ))}

              <div className="contact-action-row">
                <a href={`tel:${CONTACT_INFO.phoneHref}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 20px', borderRadius: 999, background: `linear-gradient(135deg,${colors.gold},${colors.gold2})`, color: '#fff', textDecoration: 'none', fontWeight: 900 }}>
                  <Phone size={16} /> Call office
                </a>
                <a href={`mailto:${CONTACT_INFO.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 20px', borderRadius: 999, border: '1.5px solid rgba(184,144,64,.32)', color: colors.ink, textDecoration: 'none', fontWeight: 900 }}>
                  <Mail size={16} /> Send email
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
