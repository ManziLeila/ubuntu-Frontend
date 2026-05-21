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
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: { borderRadius: '8px', fontSize: '14px' },
                  success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
                  error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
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
