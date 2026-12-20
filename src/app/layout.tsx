import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { getSiteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: '/',
  },
  title: 'Võ Hoài Buýt — AI Engineer',
  description:
    'Portfolio of Võ Hoài Buýt, an AI Engineer based in Nha Trang, Vietnam specializing in LLMs, RAG pipelines, Vector Databases, and Machine Learning systems.',
  keywords: [
    'Võ Hoài Buýt',
    'AI Engineer',
    'LLMs',
    'RAG',
    'Vector Databases',
    'Machine Learning',
    'Deep Learning',
    'ChromaDB',
    'MongoDB Atlas',
    'FastAPI',
    'Nha Trang',
    'Vietnam',
  ],
  authors: [{ name: 'Võ Hoài Buýt' }],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Võ Hoài Buýt — AI Engineer',
    description:
      'AI Engineer specializing in LLMs, RAG, Vector Databases, and Machine Learning — Nha Trang, Vietnam.',
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070B0E' },
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
  ],
};

const themeInitScript = `
(function() {
  try {
    if (localStorage.getItem('profile-theme') === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    var loc = localStorage.getItem('profile-locale');
    if (loc === 'en' || loc === 'vi') {
      document.documentElement.lang = loc;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          src="https://chat-bot-dt-widget.onrender.com/widget/embed.js"
          data-widget-key="wgt_7HQbb3IP6AoCHy9xCqyzgvYswm29LMVt"
          defer
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#F8FAFC] text-slate-900 dark:bg-[#070B0E] dark:text-slate-100"
      >
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
