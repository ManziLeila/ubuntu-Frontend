'use client';

import { useLang, LANG_OPTIONS } from '../contexts/LanguageContext';

/**
 * Horizontal language links with flags — matches landing nav link style.
 * Set CSS vars on parent: --lang-color, --lang-color-active
 * @param {boolean} compact — smaller text for mobile header
 */
export default function LanguageSelect({ compact = false }) {
  const { lang, setLanguage } = useLang();

  const baseColor = 'var(--lang-color, #162140)';
  const activeColor = 'var(--lang-color-active, #B89040)';

  return (
    <div
      role="group"
      aria-label="Choose language"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: compact ? 16 : 24,
        flexWrap: 'nowrap',
      }}
    >
      {LANG_OPTIONS.map(({ code, label, flag }) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            aria-label={label}
            title={label}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: 0,
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: compact ? 12 : 14,
              fontWeight: active ? 600 : 500,
              color: active ? activeColor : baseColor,
              textDecoration: 'none',
              letterSpacing: 'normal',
              textTransform: 'none',
              whiteSpace: 'nowrap',
              transition: 'color .15s',
              borderBottom: active ? `2px solid ${activeColor}` : '2px solid transparent',
              paddingBottom: 2,
            }}
            onMouseOver={(e) => {
              if (!active) e.currentTarget.style.color = activeColor;
            }}
            onMouseOut={(e) => {
              if (!active) e.currentTarget.style.color = baseColor;
            }}
          >
            <span
              style={{
                fontSize: compact ? 16 : 18,
                lineHeight: 1,
                flexShrink: 0,
              }}
              aria-hidden
            >
              {flag}
            </span>
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
