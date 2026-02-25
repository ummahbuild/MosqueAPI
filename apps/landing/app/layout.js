import './globals.css';

export const metadata = {
  metadataBase: new URL('https://mosque.api'),
  title: { default: 'Mosque.API — Islamic Center Database & Prayer Times API', template: '%s | Mosque.API' },
  description: 'Mosque.API: comprehensive mosque database API for developers. Islamic prayer times API, mosque finder API, real-time jamaat times, capacity, events. Free tier. Documentation at docs.mosque.api. Built by ummah.build.',
  keywords: ['Mosque API', 'mosque database API', 'Islamic prayer times API', 'mosque finder API', 'Muslim prayer app API', 'REST API mosque', 'prayer times integration', 'Islamic center directory API'],
  authors: [{ name: 'ummah.build', url: 'https://ummah.build' }],
  creator: 'ummah.build',
  applicationName: 'Mosque.API',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mosque.api',
    siteName: 'Mosque.API',
    title: 'Mosque.API — Islamic Center Database & Prayer Times API',
    description: 'Mosque database API for prayer apps and mosque finders. Free tier. Docs at docs.mosque.api.',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Mosque.API — the open global mosque DB' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ummahbuild',
    creator: '@ummahbuild',
    title: 'Mosque.API',
    description: 'Mosque database API for prayer apps and mosque finders.',
    images: ['/opengraph-image.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://mosque.api' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#111' };

export default function RootLayout({ children }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mosque.API',
    url: 'https://mosque.api',
    sameAs: ['https://x.com/ummahbuild', 'https://www.linkedin.com/company/ummah-build/', 'https://github.com/ummah-build/MosqueAPI'],
  };
  const webApiSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebAPI',
    name: 'Mosque.API',
    url: 'https://api.mosque.api',
    documentation: 'https://docs.mosque.api',
  };

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://mosque.api" />
        <meta name="theme-color" content="#111" />
        <meta name="robots" content="index, follow, max-snippet:-1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApiSchema) }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <header className="site-header">
          <nav className="site-nav" aria-label="Main">
            <a href="/" className="brand">🕌 Mosque.API</a>
            <a href="https://docs.mosque.api" target="_blank" rel="noopener noreferrer">📖 Docs</a>
            <a href="/resources">Resources</a>
            <a href="/blogs">Blogs</a>
            <a href="/use-cases">Use cases</a>
            <a href="/faq">FAQ</a>
            <a href="https://github.com/ummah-build/MosqueAPI" target="_blank" rel="noopener noreferrer">GitHub</a>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p className="footer-built">Built with ❤️ by <a href="https://ummah.build" target="_blank" rel="noopener noreferrer">ummah.build</a></p>
          <div className="footer-social" aria-label="Social">
            <a href="https://x.com/ummahbuild" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            <a href="https://www.linkedin.com/company/ummah-build/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
          </div>
          <ul className="footer-links">
            <li>© {new Date().getFullYear()}</li>
            <li><a href="https://docs.mosque.api" target="_blank" rel="noopener noreferrer">Docs</a></li>
            <li><a href="/resources">Resources</a></li>
            <li><a href="/blogs">Blogs</a></li>
            <li><a href="/use-cases">Use cases</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="https://github.com/ummah-build/MosqueAPI" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT</a></li>
          </ul>
        </footer>
      </body>
    </html>
  );
}
