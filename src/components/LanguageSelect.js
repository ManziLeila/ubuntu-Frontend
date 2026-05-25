'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang, LANG_OPTIONS } from '../contexts/LanguageContext';

function FlagIcon({ code, compact = false }) {
  const width = compact ? 23 : 27;
  const height = compact ? 15 : 18;

  if (code === 'fr') {
    return (
      <svg width={width} height={height} viewBox="0 0 27 18" aria-hidden>
        <rect width="9" height="18" fill="#2445a8" />
        <rect x="9" width="9" height="18" fill="#fff" />
        <rect x="18" width="9" height="18" fill="#ed2939" />
      </svg>
    );
  }

  if (code === 'rw') {
    return (
      <svg width={width} height={height} viewBox="0 0 27 18" aria-hidden>
        <rect width="27" height="9" fill="#00a1de" />
        <rect y="9" width="27" height="4.5" fill="#fad201" />
        <rect y="13.5" width="27" height="4.5" fill="#20603d" />
        <circle cx="21.5" cy="4.5" r="2" fill="#e5be01" />
      </svg>
    );
  }

  return (
    <svg width={width} height={height} viewBox="0 0 27 18" aria-hidden>
      <rect width="27" height="18" fill="#012169" />
      <path d="M0 0l27 18M27 0L0 18" stroke="#fff" strokeWidth="4" />
      <path d="M0 0l27 18M27 0L0 18" stroke="#c8102e" strokeWidth="2" />
      <path d="M13.5 0v18M0 9h27" stroke="#fff" strokeWidth="6" />
      <path d="M13.5 0v18M0 9h27" stroke="#c8102e" strokeWidth="3.5" />
    </svg>
  );
}

/**
 * Compact language dropdown with flags.
 * @param {boolean} compact - smaller text for mobile/header surfaces
 */
export default function LanguageSelect({ compact = false }) {
  const { lang, setLanguage } = useLang();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const current = LANG_OPTIONS.find((option) => option.code === lang) || LANG_OPTIONS[0];

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const chooseLanguage = (code) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      style={{
        position: 'relative',
        display: 'inline-block',
        color: '#111827',
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choose language"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: compact ? 5 : 7,
          padding: compact ? '4px 6px' : '6px 8px',
          border: 'none',
          background: 'transparent',
          color: 'var(--lang-color, #111827)',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: compact ? 13 : 15,
          fontWeight: 700,
          lineHeight: 1.2,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={flagWrapStyle}>
          <FlagIcon code={current.code} compact={compact} />
        </span>
        <span>{current.label}</span>
        <span
          aria-hidden
          style={{
            width: 0,
            height: 0,
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '5px solid currentColor',
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform .15s ease',
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Choose language"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            zIndex: 80,
            minWidth: compact ? 164 : 198,
            padding: 6,
            border: '1px solid #d1d5db',
            borderRadius: 4,
            background: '#ffffff',
            boxShadow: '0 14px 32px rgba(17,24,39,.14)',
          }}
        >
          {LANG_OPTIONS.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              role="option"
              aria-selected={lang === code}
              onClick={() => chooseLanguage(code)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: compact ? '8px 9px' : '10px 11px',
                border: 'none',
                borderRadius: 3,
                background: lang === code ? '#f3f4f6' : '#ffffff',
                color: '#111827',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: compact ? 14 : 16,
                fontWeight: lang === code ? 800 : 700,
                lineHeight: 1.2,
                textAlign: 'left',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={flagWrapStyle}>
                <FlagIcon code={code} compact={compact} />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const flagWrapStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  overflow: 'hidden',
  borderRadius: 1,
  boxShadow: '0 0 0 1px rgba(17,24,39,.12)',
};
