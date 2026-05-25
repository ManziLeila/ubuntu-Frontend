'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Globe2, ShieldCheck, Zap, Users, Sun, Moon, Menu, X, CheckCircle2, MapPin, Phone, Mail, Clock, Headphones } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';
import LanguageSelect from '../components/LanguageSelect';
import Footer from '../components/layout/Footer';
import LogoBadge from '../components/brand/LogoBadge';

const ROLE_DASHBOARDS = {
  client: '/client/dashboard',
  agent:  '/agent/dashboard',
  admin:  '/admin/dashboard',
};

const LANDING_NAV = [
  { labelKey: 'land_about', href: '#about' },
  { labelKey: 'land_corridors', href: '#corridors' },
  { labelKey: 'land_rates', href: '#rates' },
  { labelKey: 'land_contact', href: '#contact' },
];

const CORRIDOR_CARDS = [
  { from: 'Rwanda', to: 'Kenya', country: 'Kenya', speed: 'Same day', method: 'Mobile wallet & bank' },
  { from: 'Rwanda', to: 'Uganda', country: 'Uganda', speed: 'Minutes', method: 'Mobile money & cash' },
  { from: 'Rwanda', to: 'UAE', country: 'United Arab Emirates', speed: 'Same day', method: 'Bank transfer' },
  { from: 'Rwanda', to: 'Tanzania', country: 'Tanzania', speed: 'Same day', method: 'Mobile money & bank' },
  { from: 'Rwanda', to: 'Rwanda', country: 'Within Rwanda', speed: 'Minutes', method: 'Local transfer' },
];

const RATE_ROWS = [
  { pair: 'Rwanda -> Kenya', rate: 'Live rate', fee: 'Low spread', delivery: 'Wallet or bank' },
  { pair: 'Rwanda -> Uganda', rate: 'Live rate', fee: 'Clear upfront', delivery: 'Cash or wallet' },
  { pair: 'Rwanda -> UAE', rate: 'Live rate', fee: 'Competitive', delivery: 'Bank transfer' },
  { pair: 'Rwanda -> Tanzania', rate: 'Live rate', fee: 'Transparent fee', delivery: 'Mobile money' },
  { pair: 'Rwanda -> Rwanda', rate: '1:1 local', fee: 'Transparent fee', delivery: 'Local transfer' },
];

const CONTACT_INFO = {
  phoneDisplay: '250785914985',
  phoneHref: '+250785914985',
  email: 'ubuntuexchange7@gmail.com',
  address: 'KN 117 st, Agatare, Agatare, Nyarugenge, Nyarugenge, Umujyi wa Kigali',
  hours: 'Monday to Friday, 8:00 AM - 6:00 PM',
};

const LIGHT = {
  bg:        '#FFFFFF',
  bgHero:    'linear-gradient(160deg, #EEF3FF 0%, #FFFFFF 55%, #FDF8EE 100%)',
  nav:       'rgba(255,255,255,.95)',
  navBdr:    'rgba(22,33,64,.1)',
  navShadow: '0 1px 12px rgba(22,33,64,.06)',
  text:      '#162140',
  textSub:   '#4A5A80',
  gold:      '#B89040',
  goldViv:   '#C9A020',
  goldPale:  '#F0E4BC',
  goldBdr:   'rgba(184,144,64,.3)',
  cardBg:    '#FFFFFF',
  cardBdr:   'rgba(22,33,64,.1)',
  cardShadow:'0 8px 32px rgba(22,33,64,.08)',
  statsBg:   '#F4F7FF',
  statsBdr:  'rgba(22,33,64,.1)',
  pill:      '#F0E4BC',
  pillBdr:   'rgba(184,144,64,.3)',
  pillText:  '#162140',
  ctaBg:     'linear-gradient(135deg,#162140 0%,#1E3A6E 100%)',
  ctaText:   '#FFFFFF',
  ctaSub:    'rgba(255,255,255,.65)',
  linkColor: '#162140',
  mobileMenu:'#ffffff',
};

const DARK = {
  bg:        '#07111f',
  bgHero:    '#07111f',
  nav:       'rgba(7,17,31,.95)',
  navBdr:    'rgba(255,255,255,.07)',
  navShadow: 'none',
  text:      '#f0e2c4',
  textSub:   'rgba(245,240,232,.55)',
  gold:      '#c9a870',
  goldViv:   '#d4af7a',
  goldPale:  'rgba(201,168,112,.12)',
  goldBdr:   'rgba(201,168,112,.3)',
  cardBg:    'rgba(10,22,40,.85)',
  cardBdr:   'rgba(201,168,112,.2)',
  cardShadow:'0 8px 32px rgba(0,0,0,.3)',
  statsBg:   'rgba(255,255,255,.02)',
  statsBdr:  'rgba(255,255,255,.06)',
  pill:      '#0a1628',
  pillBdr:   'rgba(201,168,112,.3)',
  pillText:  '#c9a870',
  ctaBg:     'linear-gradient(135deg,rgba(201,168,112,.12) 0%,rgba(201,168,112,.04) 100%)',
  ctaText:   '#f0e2c4',
  ctaSub:    'rgba(245,240,232,.5)',
  linkColor: 'rgba(245,240,232,.6)',
  mobileMenu:'#0a1628',
};

export default function LandingPage() {
  const { user, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const C = theme === 'dark' ? DARK : LIGHT;
  const isDark = theme === 'dark';

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted || isLoading || !user) return;
    router.replace(ROLE_DASHBOARDS[user.role] ?? '/login');
  }, [user, isLoading, mounted, router]);

  if (!mounted) {
    return (
      <div style={{ minHeight: '100vh', background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', border: `3px solid ${C.gold}`, borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    );
  }
  if (user) return null;

  return (
    <>
      <style>{`
        @keyframes spin   { to { transform: rotate(360deg) } }
        @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes fadein { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse  { 0%,100%{opacity:.7} 50%{opacity:1} }
        .hero-title  { animation: fadein .8s ease both }
        .hero-sub    { animation: fadein .8s .18s ease both }
        .hero-cta    { animation: fadein .8s .32s ease both }
        .card-float  { animation: float 5s ease-in-out infinite }
        .card-float2 { animation: float 6s 1.2s ease-in-out infinite }
        .feat-card   { transition: border-color .2s ease, transform .2s ease }
        .svc-card    { transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease }
        .services-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
        .contact-grid { display: grid; grid-template-columns: minmax(0, .95fr) minmax(320px, 1.05fr); gap: 0; }
        .contact-intro { border-right-width: 1px; border-right-style: solid; }
        .contact-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .hero-globe-img {
          width: 100%; max-width: 720px; height: auto;
          display: block; margin: 0 auto;
          border-radius: 16px;
        }

        /* Nav links — hide on mobile */
        .nav-links { display: flex; }
        .nav-auth  { display: flex; }
        .hamburger { display: none; }

        /* Floating cards — hide on mobile */
        .float-card { display: block; }

        /* Stats grid — 4 col on desktop */
        .stats-grid { grid-template-columns: repeat(4,1fr); }

        @media (max-width: 900px) {
          .nav-links { display: none !important; }
          .nav-auth  { display: none !important; }
          .hamburger { display: flex !important; }
          .float-card { display: none !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; gap: 0 !important; }
          .services-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-intro { border-right-width: 0 !important; border-bottom-width: 1px; border-bottom-style: solid; }
        }

        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .hero-cta-wrap { flex-direction: column !important; align-items: stretch !important; }
          .hero-cta-wrap a { justify-content: center !important; }
          .pills-wrap { flex-wrap: wrap !important; }
          .cta-section { margin: 0 16px 64px !important; padding: 48px 24px !important; }
          .feat-section { padding: 64px 20px !important; }
          .svc-section { padding: 64px 20px !important; }
          .nav-pad { padding: 0 16px !important; }
          .contact-section { padding: 64px 16px 80px !important; }
          .contact-panel { border-radius: 22px !important; }
          .contact-pad { padding: 28px 20px !important; }
          .contact-actions a { width: 100%; justify-content: center; }
        }
      `}</style>

      <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: 'Inter, system-ui, sans-serif', overflowX: 'hidden', transition: 'background .3s, color .3s' }}>

        {/* ── NAV ── */}
        <nav className="nav-pad" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, padding: '0 40px', height: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: C.nav, backdropFilter: 'blur(14px)', borderBottom: `1px solid ${C.navBdr}`, boxShadow: C.navShadow, transition: 'background .3s, border-color .3s' }}>

          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <LogoBadge size={40} gold={C.gold} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text, lineHeight: 1.2 }}>Ubuntu International</div>
              <div style={{ fontSize: 10, color: C.gold, fontWeight: 600, letterSpacing: '.05em' }}>Exchange Ltd</div>
            </div>
          </div>

          {/* Desktop nav links + languages (same style) */}
          <div className="nav-links" style={{ alignItems: 'center', gap: 32 }}>
            {LANDING_NAV.map(item => (
              <a key={item.href} href={item.href} style={{ fontSize: 14, color: C.linkColor, textDecoration: 'none', fontWeight: 500, transition: 'color .15s' }}
                onMouseOver={e => e.currentTarget.style.color = C.gold}
                onMouseOut={e => e.currentTarget.style.color = C.linkColor}
              >{t[item.labelKey]}</a>
            ))}
            <div style={{ width: 1, height: 18, background: C.navBdr, flexShrink: 0 }} />
            <div style={{ ['--lang-color']: C.linkColor, ['--lang-color-active']: C.gold }}>
              <LanguageSelect />
            </div>
          </div>

          {/* Desktop right controls */}
          <div className="nav-auth" style={{ alignItems: 'center', gap: 12 }}>
            <button onClick={toggleTheme}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: '50%', border: `1.5px solid ${C.goldBdr}`, background: C.goldPale, cursor: 'pointer', color: C.gold }}>
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <Link href="/apply-agent" style={{ fontSize: 13, fontWeight: 600, color: C.textSub, textDecoration: 'none', padding: '8px 10px' }}>{t.land_become_agent}</Link>
            <Link href="/login" style={{ fontSize: 14, fontWeight: 700, color: C.gold, textDecoration: 'none', padding: '8px 14px' }}>{t.land_login}</Link>
            <Link href="/register" style={{ fontSize: 13, fontWeight: 700, padding: '9px 20px', borderRadius: 100, background: `linear-gradient(135deg,${C.gold},${C.goldViv})`, color: '#fff', textDecoration: 'none' }}>{t.land_signup}</Link>
          </div>

          {/* Mobile: toggles + hamburger */}
          <div className="hamburger" style={{ alignItems: 'center', gap: 8 }}>
            <div style={{ ['--lang-color']: C.linkColor, ['--lang-color-active']: C.gold }}>
              <LanguageSelect compact />
            </div>
            <button onClick={toggleTheme}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34, borderRadius: '50%', border: `1.5px solid ${C.goldBdr}`, background: C.goldPale, cursor: 'pointer', color: C.gold }}>
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button onClick={() => setMenuOpen(o => !o)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 8, border: `1px solid ${C.goldBdr}`, background: 'none', cursor: 'pointer', color: C.text }}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div style={{ position: 'fixed', top: 70, left: 0, right: 0, zIndex: 49, background: C.mobileMenu, borderBottom: `1px solid ${C.navBdr}`, padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 4, boxShadow: '0 8px 24px rgba(0,0,0,.12)' }}>
            <div style={{ padding: '12px 0', borderBottom: `1px solid ${C.navBdr}`, ['--lang-color']: C.linkColor, ['--lang-color-active']: C.gold }}>
              <LanguageSelect />
            </div>
            {LANDING_NAV.map(item => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                style={{ fontSize: 15, color: C.linkColor, textDecoration: 'none', fontWeight: 500, padding: '10px 0', borderBottom: `1px solid ${C.navBdr}` }}>{t[item.labelKey]}</a>
            ))}
            <Link href="/apply-agent" onClick={() => setMenuOpen(false)}
              style={{ fontSize: 15, fontWeight: 600, color: C.textSub, textDecoration: 'none', padding: '10px 0', borderBottom: `1px solid ${C.navBdr}` }}>{t.land_become_agent}</Link>
            <Link href="/login" onClick={() => setMenuOpen(false)}
              style={{ fontSize: 15, fontWeight: 700, color: C.gold, textDecoration: 'none', padding: '10px 0', borderBottom: `1px solid ${C.navBdr}` }}>{t.land_login}</Link>
            <Link href="/register" onClick={() => setMenuOpen(false)}
              style={{ display: 'block', marginTop: 8, textAlign: 'center', padding: '12px', borderRadius: 100, background: `linear-gradient(135deg,${C.gold},${C.goldViv})`, color: '#fff', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>{t.land_signup}</Link>
          </div>
        )}

        {/* ── HERO ── */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', paddingTop: 70, overflow: 'hidden', background: C.bgHero, transition: 'background .3s' }}>

          {isDark && <>
            <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle,rgba(201,168,112,.12) 0%,transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 480, height: 480, borderRadius: '50%', background: 'radial-gradient(ellipse at 35% 35%,rgba(201,168,112,.18) 0%,rgba(100,80,20,.15) 55%,transparent 80%)', boxShadow: '0 0 100px 30px rgba(201,168,112,.07)', pointerEvents: 'none' }} />
          </>}

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: 780, padding: '0 20px', width: '100%' }}>
            <div className="hero-title" style={{ marginBottom: 8 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 16px', borderRadius: 100, border: `1.5px solid ${C.goldBdr}`, background: C.goldPale, fontSize: 11, fontWeight: 700, color: C.gold, marginBottom: 24 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.gold, animation: 'pulse 2s infinite', flexShrink: 0 }} />
                {t.land_tagline}
              </div>
              <h1 style={{ fontSize: 'clamp(32px,6vw,76px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-.03em', color: C.text, margin: 0 }}>
                {t.land_hero_title}<br />
                <span style={{ color: C.goldViv }}>
                  {t.land_hero_sub_title}
                </span>
              </h1>
            </div>

            <p className="hero-sub" style={{ fontSize: 'clamp(14px,2vw,18px)', color: C.textSub, maxWidth: 520, margin: '20px auto 36px', lineHeight: 1.7 }}>
              {t.land_hero_desc}
            </p>

            <div className="hero-cta hero-cta-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 36 }}>
              <Link href="/register" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 50, padding: '0 28px', borderRadius: 100, background: `linear-gradient(135deg,${C.gold},${C.goldViv})`, color: '#fff', fontWeight: 700, fontSize: 15, textDecoration: 'none', boxShadow: `0 6px 24px ${C.gold}55`, whiteSpace: 'nowrap' }}>
                {t.land_send_now} <ArrowRight size={17} />
              </Link>
              <Link href="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 50, padding: '0 26px', borderRadius: 100, border: `2px solid ${C.goldBdr}`, color: C.text, fontWeight: 600, fontSize: 15, textDecoration: 'none', whiteSpace: 'nowrap' }}>
                {t.land_sign_in}
              </Link>
            </div>

            {/* Corridor pills */}
            <div className="pills-wrap" style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
              {[['Rwanda','Kenya'],['Rwanda','Uganda'],['Rwanda','UAE'],['Rwanda','Tanzania'],['Rwanda','Rwanda']].map(([f, to]) => (
                <div key={to} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 100, border: `1.5px solid ${C.pillBdr}`, background: C.pill, fontSize: 12, fontWeight: 600, color: C.pillText, whiteSpace: 'nowrap' }}>
                  {f} <ArrowRight size={10} style={{ opacity: .5 }} /> {to}
                </div>
              ))}
            </div>

            {/* Globe graphic — no card, sits under corridor pills */}
            <div style={{ maxWidth: 720, margin: '16px auto 48px', width: '100%', padding: '0 12px' }}>
              <Image
                className="hero-globe-img"
                src="/global-globe.png"
                alt={t.land_global_title}
                width={1024}
                height={681}
                sizes="(max-width: 900px) 92vw, 720px"
                priority
              />
              <p style={{ marginTop: 20, fontSize: 15, fontWeight: 700, color: C.gold, textAlign: 'center', lineHeight: 1.5 }}>
                {t.land_global_title}
              </p>
            </div>
          </div>

          {/* Floating stat cards — hidden on mobile via CSS */}
          <div className="float-card card-float" style={{ position: 'absolute', left: '3%', top: '36%', background: C.cardBg, border: `1px solid ${C.cardBdr}`, borderRadius: 20, padding: '20px 24px', minWidth: 185, boxShadow: C.cardShadow, backdropFilter: isDark ? 'blur(16px)' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: C.textSub, fontWeight: 700 }}>Clear pricing</span>
              <div style={{ width: 26, height: 26, borderRadius: '50%', background: C.goldPale, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 size={13} style={{ color: C.gold }} />
              </div>
            </div>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.text, letterSpacing: '-.02em' }}>Know before you send</div>
            <div style={{ fontSize: 11, color: C.gold, marginTop: 6, fontWeight: 700, lineHeight: 1.45 }}>Rates, fees, and delivery options are shown upfront.</div>
            <div style={{ marginTop: 10, height: 4, borderRadius: 2, background: C.cardBdr }}>
              <div style={{ width: '84%', height: '100%', borderRadius: 2, background: `linear-gradient(90deg,${C.gold},${C.goldViv})` }} />
            </div>
          </div>

          <div className="float-card card-float2" style={{ position: 'absolute', right: '3%', top: '44%', background: C.cardBg, border: `1px solid ${C.cardBdr}`, borderRadius: 20, padding: '20px 24px', minWidth: 170, boxShadow: C.cardShadow, backdropFilter: isDark ? 'blur(16px)' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: C.textSub, fontWeight: 700 }}>Transfer support</span>
              <div style={{ width: 26, height: 26, borderRadius: '50%', background: C.goldPale, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Headphones size={13} style={{ color: C.gold }} />
              </div>
            </div>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.text, letterSpacing: '-.02em' }}>Help when it matters</div>
            <div style={{ fontSize: 11, color: C.gold, marginTop: 6, fontWeight: 700, lineHeight: 1.45 }}>Speak with the Kigali team for account and transfer help.</div>
            <div style={{ marginTop: 10, height: 4, borderRadius: 2, background: C.cardBdr }}>
              <div style={{ width: '78%', height: '100%', borderRadius: 2, background: `linear-gradient(90deg,${C.gold},${C.goldViv})` }} />
            </div>
          </div>
        </section>

        {/* ── STATS ROW ── */}
        <section style={{ borderTop: `1px solid ${C.statsBdr}`, borderBottom: `1px solid ${C.statsBdr}`, padding: '40px 20px', display: 'flex', justifyContent: 'center', background: C.statsBg }}>
          <div className="stats-grid" style={{ maxWidth: 900, width: '100%', display: 'grid', gap: 0 }}>
            {[
              { icon: ShieldCheck, title: 'Verified transfers', label: 'KYC and AML checks protect every account.' },
              { icon: Globe2, title: 'Regional reach', label: 'Send from Rwanda to key African corridors.' },
              { icon: Clock, title: 'Real-time tracking', label: 'Follow each transfer from request to payout.' },
              { icon: Headphones, title: 'Local assistance', label: 'Get support from the Kigali office team.' },
            ].map(({ icon: Icon, title, label }, i) => (
              <div key={label} style={{ textAlign: 'center', padding: '12px 16px', borderRight: i % 2 === 0 ? `1px solid ${C.statsBdr}` : 'none', borderBottom: i < 2 ? `1px solid ${C.statsBdr}` : 'none' }}>
                <div style={{ width: 42, height: 42, borderRadius: 14, background: C.goldPale, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C.gold, marginBottom: 12 }}>
                  <Icon size={18} />
                </div>
                <div style={{ fontSize: 'clamp(15px,2vw,18px)', fontWeight: 900, color: C.text }}>{title}</div>
                <div style={{ fontSize: 12, color: C.gold, marginTop: 6, fontWeight: 700, lineHeight: 1.45 }}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SERVICES (promo images) ── */}
        <section className="svc-section" style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14 }}>{t.land_services_tag}</div>
            <h2 style={{ fontSize: 'clamp(24px,4vw,40px)', fontWeight: 900, color: C.text, margin: '0 0 14px', lineHeight: 1.15 }}>{t.land_services_title}</h2>
            <p style={{ fontSize: 'clamp(14px,2vw,16px)', color: C.textSub, margin: 0, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.65 }}>{t.land_services_subtitle}</p>
          </div>
          <div className="services-grid">
            {[
              { src: '/services/foreign-exchange.png', title: t.land_svc_fx_title, desc: t.land_svc_fx_desc },
              { src: '/services/mobile-wallet.png', title: t.land_svc_wallet_title, desc: t.land_svc_wallet_desc },
              { src: '/services/cash-pickup.png', title: t.land_svc_cash_title, desc: t.land_svc_cash_desc },
              { src: '/services/bank-transfer.png', title: t.land_svc_bank_title, desc: t.land_svc_bank_desc },
            ].map(({ src, title, desc }) => (
              <article
                key={src}
                className="svc-card"
                style={{
                  borderRadius: 20,
                  overflow: 'hidden',
                  border: `1.5px solid ${C.cardBdr}`,
                  background: C.cardBg,
                  boxShadow: C.cardShadow,
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = C.gold;
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = `0 20px 48px ${isDark ? 'rgba(0,0,0,.35)' : 'rgba(22,33,64,.12)'}`;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = C.cardBdr;
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = C.cardShadow;
                }}
              >
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 10', background: isDark ? '#0a1628' : '#eef3ff' }}>
                  <Image
                    src={src}
                    alt={title}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    priority={src.includes('foreign-exchange')}
                  />
                </div>
                <div style={{ padding: '22px 24px 26px' }}>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: C.text, margin: '0 0 10px', lineHeight: 1.2 }}>{title}</h3>
                  <p style={{ fontSize: 14, color: C.textSub, lineHeight: 1.65, margin: 0 }}>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="feat-section" style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14 }}>{t.land_why}</div>
            <h2 style={{ fontSize: 'clamp(24px,4vw,44px)', fontWeight: 900, color: C.text, margin: 0, lineHeight: 1.15 }}>{t.land_features_title}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: 18 }}>
            {[
              { icon: Zap,        title: t.land_feat1_title, desc: t.land_feat1_desc },
              { icon: ShieldCheck,title: t.land_feat2_title, desc: t.land_feat2_desc },
              { icon: Globe2,     title: t.land_feat3_title, desc: t.land_feat3_desc },
              { icon: Users,      title: t.land_feat4_title, desc: t.land_feat4_desc },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="feat-card" style={{ padding: '28px 22px', borderRadius: 20, border: `1.5px solid ${C.cardBdr}`, background: C.cardBg, boxShadow: C.cardShadow }}
                onMouseOver={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = C.cardBdr; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ width: 46, height: 46, borderRadius: 13, background: C.goldPale, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={20} style={{ color: C.gold }} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 800, color: C.text, margin: '0 0 10px' }}>{title}</h3>
                <p style={{ fontSize: 14, color: C.textSub, lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section className="cta-section" style={{ margin: '0 24px 80px', borderRadius: 24, padding: '56px 32px', textAlign: 'center', background: C.ctaBg, border: isDark ? `1px solid ${C.goldBdr}` : 'none', boxShadow: isDark ? 'none' : '0 16px 64px rgba(22,33,64,.2)' }}>
          <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 900, color: C.ctaText, margin: '0 0 14px', lineHeight: 1.15 }}>
            {t.land_cta_title}
          </h2>
          <p style={{ fontSize: 'clamp(14px,2vw,16px)', color: C.ctaSub, marginBottom: 32, maxWidth: 440, marginLeft: 'auto', marginRight: 'auto' }}>
            {t.land_cta_desc}
          </p>
          <Link href="/register" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 50, padding: '0 28px', borderRadius: 100, background: `linear-gradient(135deg,${C.gold},${C.goldViv})`, color: '#fff', fontWeight: 700, fontSize: 15, textDecoration: 'none', boxShadow: `0 6px 24px ${C.gold}55` }}>
            {t.land_cta_btn} <ArrowRight size={17} />
          </Link>
        </section>

        <section id="about" style={{ scrollMarginTop: 90, maxWidth: 1100, margin: '0 auto', padding: '90px 24px 70px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28, alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14 }}>{t.land_about}</div>
              <h2 style={{ fontSize: 'clamp(26px,4vw,44px)', fontWeight: 900, color: C.text, margin: '0 0 16px', lineHeight: 1.12 }}>Ubuntu International Exchange connects families across borders.</h2>
              <p style={{ fontSize: 16, color: C.textSub, lineHeight: 1.75, margin: '0 0 22px' }}>We help Rwandans and the diaspora send money with confidence through secure transfers, clear pricing, live tracking, and compliant KYC/AML processes.</p>
              <div style={{ display: 'grid', gap: 12 }}>
                {['Licensed and compliance-first operations', 'Real-time transfer tracking from start to finish', 'Support for mobile money, bank transfer, and cash services'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: C.textSub, fontSize: 14 }}>
                    <CheckCircle2 size={17} style={{ color: C.gold, flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ borderRadius: 24, padding: 28, background: C.cardBg, border: `1.5px solid ${C.cardBdr}`, boxShadow: C.cardShadow }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
                {[['Clear fees', 'See costs before confirming'], ['Live status', 'Track each transfer'], ['Secure checks', 'KYC and AML review'], ['Local office', 'Support in Kigali']].map(([value, label]) => (
                  <div key={label} style={{ padding: 18, borderRadius: 18, background: C.statsBg, border: `1px solid ${C.statsBdr}` }}>
                    <div style={{ fontSize: 26, fontWeight: 900, color: C.text }}>{value}</div>
                    <div style={{ fontSize: 12, color: C.gold, fontWeight: 700, marginTop: 6 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="corridors" style={{ scrollMarginTop: 90, maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 42 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14 }}>{t.land_corridors}</div>
            <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', fontWeight: 900, color: C.text, margin: '0 0 14px' }}>Popular corridors from Rwanda</h2>
            <p style={{ fontSize: 16, color: C.textSub, lineHeight: 1.7, maxWidth: 620, margin: '0 auto' }}>Send to key regional and international destinations with reliable payout options for your recipient.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 18 }}>
            {CORRIDOR_CARDS.map(card => (
              <article key={card.to} className="feat-card" style={{ padding: 24, borderRadius: 22, background: C.cardBg, border: `1.5px solid ${C.cardBdr}`, boxShadow: C.cardShadow }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{ fontSize: 20, fontWeight: 900, color: C.text }}>{card.from}</div>
                  <ArrowRight size={18} style={{ color: C.gold }} />
                  <div style={{ fontSize: 20, fontWeight: 900, color: C.gold }}>{card.to}</div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.text, marginBottom: 8 }}>{card.country}</div>
                <div style={{ fontSize: 13, color: C.textSub, lineHeight: 1.6 }}>Delivery: {card.speed}</div>
                <div style={{ fontSize: 13, color: C.textSub, lineHeight: 1.6 }}>Payout: {card.method}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="rates" style={{ scrollMarginTop: 90, maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ borderRadius: 28, overflow: 'hidden', background: C.cardBg, border: `1.5px solid ${C.cardBdr}`, boxShadow: C.cardShadow }}>
            <div style={{ padding: '34px 28px', background: C.statsBg, borderBottom: `1px solid ${C.statsBdr}` }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 12 }}>{t.land_rates}</div>
              <h2 style={{ fontSize: 'clamp(25px,4vw,40px)', fontWeight: 900, color: C.text, margin: '0 0 10px' }}>Transparent rates before you send</h2>
              <p style={{ fontSize: 15, color: C.textSub, lineHeight: 1.7, margin: 0 }}>Rates are refreshed regularly and displayed before confirmation, so you always know the amount your recipient receives.</p>
            </div>
            <div style={{ display: 'grid' }}>
              {RATE_ROWS.map((row, index) => (
                <div key={row.pair} style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr 1fr', gap: 12, padding: '18px 24px', borderBottom: index === RATE_ROWS.length - 1 ? 'none' : `1px solid ${C.statsBdr}`, alignItems: 'center' }}>
                  <div style={{ fontWeight: 900, color: C.text }}>{row.pair}</div>
                  <div style={{ color: C.textSub, fontSize: 14 }}>{row.rate}</div>
                  <div style={{ color: C.textSub, fontSize: 14 }}>{row.fee}</div>
                  <div style={{ color: C.gold, fontSize: 14, fontWeight: 800 }}>{row.delivery}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" style={{ scrollMarginTop: 90, maxWidth: 1100, margin: '0 auto', padding: '80px 24px 100px' }}>
          <div className="contact-panel" style={{ borderRadius: 30, overflow: 'hidden', background: C.cardBg, border: `1.5px solid ${C.cardBdr}`, boxShadow: C.cardShadow }}>
            <div className="contact-grid">
              <div className="contact-intro contact-pad" style={{ padding: '44px 36px', background: isDark ? 'rgba(201,168,112,.06)' : '#f8fafc', borderColor: C.statsBdr }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: C.gold, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14 }}>{t.land_contact}</div>
                <h2 style={{ fontSize: 'clamp(26px,4vw,42px)', fontWeight: 900, color: C.text, margin: '0 0 14px', lineHeight: 1.12 }}>Contact Ubuntu International Exchange Ltd</h2>
                <p style={{ fontSize: 16, color: C.textSub, lineHeight: 1.75, margin: '0 0 26px' }}>For transfer assistance, agent onboarding, rates, compliance, or account verification, contact our Kigali office. Our team will review your request and guide you through the correct next step.</p>
                <div style={{ display: 'grid', gap: 12 }}>
                  {['Money transfer and payout support', 'Agent application and onboarding assistance', 'KYC, AML, and account verification guidance'].map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: C.textSub, fontSize: 14, fontWeight: 700, lineHeight: 1.45 }}>
                      <CheckCircle2 size={17} style={{ color: C.gold, flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 30, padding: 20, borderRadius: 18, background: C.goldPale, border: `1px solid ${C.goldBdr}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: C.gold, fontWeight: 900, marginBottom: 6 }}>
                    <Clock size={18} />
                    <span>Office hours</span>
                  </div>
                  <p style={{ color: C.textSub, fontSize: 14, lineHeight: 1.65, margin: 0 }}>{CONTACT_INFO.hours}. For faster service, include your full name, country, and the reason for your inquiry.</p>
                </div>
              </div>
              <div className="contact-pad" style={{ display: 'grid', gap: 14, padding: '44px 36px', alignContent: 'center' }}>
                {[
                  { icon: Phone, label: 'Telephone', value: CONTACT_INFO.phoneDisplay, href: `tel:${CONTACT_INFO.phoneHref}`, note: 'Speak directly with the office team.' },
                  { icon: Mail, label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}`, note: 'Best for documents and detailed inquiries.' },
                  { icon: MapPin, label: 'Registered office', value: CONTACT_INFO.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`, note: 'Open in Google Maps for directions.' },
                ].map(({ icon: Icon, label, value, href, note }) => (
                  <div key={label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: 20, borderRadius: 18, background: isDark ? 'rgba(255,255,255,.025)' : '#fff', border: `1.5px solid ${C.cardBdr}`, boxShadow: C.cardShadow }}>
                    <div style={{ width: 44, height: 44, borderRadius: 14, background: C.goldPale, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.gold, flexShrink: 0 }}><Icon size={19} /></div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: C.textSub, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.08em' }}>{label}</div>
                      <a href={href} target={label === 'Registered office' ? '_blank' : undefined} rel={label === 'Registered office' ? 'noreferrer' : undefined} style={{ display: 'inline-block', fontSize: 16, color: C.text, fontWeight: 900, marginTop: 5, textDecoration: 'none', lineHeight: 1.45, wordBreak: 'break-word' }}>{value}</a>
                      <div style={{ fontSize: 13, color: C.textSub, lineHeight: 1.55, marginTop: 6 }}>{note}</div>
                    </div>
                  </div>
                ))}
                <div className="contact-actions" style={{ marginTop: 10 }}>
                  <a href={`tel:${CONTACT_INFO.phoneHref}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 20px', borderRadius: 999, background: `linear-gradient(135deg,${C.gold},${C.goldViv})`, color: '#fff', textDecoration: 'none', fontWeight: 900 }}>
                    <Phone size={16} /> Call office
                  </a>
                  <a href={`mailto:${CONTACT_INFO.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 20px', borderRadius: 999, border: `1.5px solid ${C.goldBdr}`, color: C.text, textDecoration: 'none', fontWeight: 900 }}>
                    <Mail size={16} /> Email us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

