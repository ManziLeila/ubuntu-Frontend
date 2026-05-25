'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang, LANG_OPTIONS } from '../contexts/LanguageContext';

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
        <span style={{ fontSize: compact ? 17 : 20, lineHeight: 1 }} aria-hidden>
          {current.flag}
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
          {LANG_OPTIONS.map(({ code, label, flag }) => (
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
              <span
                style={{
                  fontSize: compact ? 18 : 21,
                  lineHeight: 1,
                  flexShrink: 0,
                }}
                aria-hidden
              >
                {flag}
              </span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
