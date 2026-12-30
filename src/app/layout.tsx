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
  title: 'Võ Hoài Buýt | AI Engineer',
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
    title: 'Võ Hoài Buýt | AI Engineer',
    description:
      'AI Engineer specializing in LLMs, RAG, Vector Databases, and Machine Learning, based in Nha Trang, Vietnam.',
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F5F0' },
    { media: '(prefers-color-scheme: dark)', color: '#121210' },
  ],
};

const themeInitScript = `
(function() {
  try {
    if (localStorage.getItem('profile-theme') === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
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
    <html lang="vi" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          src="https://retrieval-thermal-cruise-reality.trycloudflare.com/widget/embed.js"
          data-widget-key="wgt_hdT7kXNzL1hI0bIHSlci8ywS7s2tJ8gZ"
          defer
        ></script>
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
      >
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
