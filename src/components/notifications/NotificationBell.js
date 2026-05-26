'use client';

import { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import { useNotifications } from '../../contexts/NotificationContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import clsx from 'clsx';

export default function NotificationBell() {
  const { notifications, unreadCount, markAllRead } = useNotifications();
  const { theme } = useTheme();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isDark = theme === 'dark';

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const preview = Array.isArray(notifications) ? notifications.slice(0, 5) : [];
  const getActionUrl = (notification) => notification?.data?.actionUrl || notification?.data?.url || null;
  const styles = {
    panel: {
      background: isDark ? '#0f1a2b' : '#ffffff',
      borderColor: isDark ? 'rgba(240,226,196,.16)' : 'rgba(17,24,39,.10)',
      color: isDark ? '#f8fafc' : '#111827',
    },
    headerBorder: {
      borderColor: isDark ? 'rgba(240,226,196,.14)' : '#e5e7eb',
    },
    title: {
      color: isDark ? '#f8fafc' : '#111827',
    },
    action: {
      color: '#c9a870',
    },
    item: (read) => ({
      background: read ? 'transparent' : isDark ? 'rgba(201,168,112,.10)' : '#fff7ed',
    }),
    itemTitle: {
      color: isDark ? '#f8fafc' : '#111827',
    },
    itemBody: {
      color: isDark ? 'rgba(248,250,252,.76)' : '#374151',
    },
    itemTime: {
      color: isDark ? 'rgba(248,250,252,.54)' : '#6b7280',
    },
    empty: {
      color: isDark ? 'rgba(248,250,252,.62)' : '#6b7280',
    },
    footerBorder: {
      borderColor: isDark ? 'rgba(240,226,196,.14)' : '#e5e7eb',
    },
  };

  return (
    <div className="relative" ref={ref}>
      {/* Bell button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white leading-none">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-xl shadow-xl border z-50 overflow-hidden" style={styles.panel}>
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b" style={styles.headerBorder}>
            <span className="text-sm font-semibold" style={styles.title}>
              Notifications
              {unreadCount > 0 && (
                <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-600">
                  {unreadCount}
                </span>
              )}
            </span>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="flex items-center gap-1 text-xs font-medium transition-colors"
                style={styles.action}
              >
                <CheckCheck size={13} />
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <ul className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
            {preview.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm" style={styles.empty}>
                No notifications yet
              </li>
            ) : (
              preview.map((n) => (
                <li
                  key={n.id}
                  className={clsx(
                    'px-4 py-3 transition-colors cursor-default',
                  )}
                  style={styles.item(n.read)}
                >
                  <div className="flex items-start gap-2.5">
                    {!n.read && (
                      <span className="mt-1.5 flex-shrink-0 h-2 w-2 rounded-full bg-brand-600" />
                    )}
                    {n.read && <span className="mt-1.5 flex-shrink-0 h-2 w-2" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={styles.itemTitle}>{n.title}</p>
                      {n.body && (
                        <p className="text-xs mt-0.5 line-clamp-2" style={styles.itemBody}>{n.body}</p>
                      )}
                      {getActionUrl(n) && (
                        <a
                          href={getActionUrl(n)}
                          className="inline-block text-xs font-semibold mt-1"
                          style={styles.action}
                          onClick={() => setOpen(false)}
                        >
                          View details
                        </a>
                      )}
                      <p className="text-[11px] mt-1" style={styles.itemTime}>
                        {formatDistanceToNow(new Date(n.createdAt || n.timestamp || Date.now()), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>

          {/* Footer */}
          <div className="border-t px-4 py-2.5" style={styles.footerBorder}>
            <Link
              href={user?.role === 'admin' ? '/admin/kyc' : '/client/dashboard'}
              onClick={() => setOpen(false)}
              className="block text-center text-xs font-medium transition-colors"
              style={styles.action}
            >
              {user?.role === 'admin' ? 'View KYC queue' : 'Back to dashboard'}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
