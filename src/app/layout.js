import './globals.css';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../contexts/AuthContext';
import { SocketProvider } from '../contexts/SocketContext';
import { NotificationProvider } from '../contexts/NotificationContext';
import { ThemeProvider } from '../contexts/ThemeContext';
import { LanguageProvider } from '../contexts/LanguageContext';
import GoogleProvider from '../components/GoogleProvider';

export const metadata = {
  title: 'Ubuntu International Exchange Ltd — International Money Transfers',
  description: 'Send money across borders fast, safe, and affordable.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <ThemeProvider>
        <LanguageProvider>
        <GoogleProvider>
        <AuthProvider>
          <SocketProvider>
            <NotificationProvider>
              {children}
              <Toaster
                position="top-center"
                gutter={10}
                toastOptions={{
                  duration: 4000,
                  className: 'ubuntu-toast',
                  style: {
                    borderRadius: '16px',
                    fontSize: '14px',
                    fontWeight: 650,
                    padding: '14px 18px',
                    minWidth: 'min(420px, calc(100vw - 32px))',
                    maxWidth: 'min(520px, calc(100vw - 32px))',
                    background: 'rgba(15, 26, 43, .96)',
                    color: '#f8fafc',
                    border: '1px solid rgba(201,168,112,.24)',
                    boxShadow: '0 24px 60px rgba(0,0,0,.28), 0 0 0 1px rgba(255,255,255,.04) inset',
                    backdropFilter: 'blur(18px)',
                  },
                  success: {
                    iconTheme: { primary: '#22c55e', secondary: '#07111f' },
                    style: {
                      borderColor: 'rgba(34,197,94,.32)',
                      background: 'linear-gradient(135deg, rgba(6,78,59,.96), rgba(15,26,43,.96))',
                    },
                  },
                  error: {
                    iconTheme: { primary: '#f87171', secondary: '#07111f' },
                    style: {
                      borderColor: 'rgba(248,113,113,.34)',
                      background: 'linear-gradient(135deg, rgba(127,29,29,.96), rgba(15,26,43,.96))',
                    },
                  },
                }}
              />
            </NotificationProvider>
          </SocketProvider>
        </AuthProvider>
        </GoogleProvider>
        </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
