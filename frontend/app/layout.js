import { AuthProvider } from '@/context/AuthContext';
import './globals.css';
import Navbar from '@/components/Navbar';
import WhatsAppButton from '@/components/WhatsAppButton';
import Footer from '@/components/Footer';
import SEO from '../next-seo.config';

export const metadata = {
  metadataBase: new URL('https://www.treatbox.in'), // Change to your live domain
  title: {
    default: SEO.defaultTitle,
    template: SEO.titleTemplate,
  },
  description: SEO.description,
  keywords: SEO.keywords,
  authors: SEO.authors,
  openGraph: SEO.openGraph,
  twitter: SEO.twitter,
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
        {children}
        <WhatsAppButton />
        <Footer />
        </AuthProvider>
        </body>
    </html>
  );
}