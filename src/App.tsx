import {useState, useEffect, FormEvent} from 'react';
import {
  GPU_CATALOG,
  GPU_TICKER_ITEMS,
  type BillingPeriod,
  type GpuSpec,
  type GpuTier,
  type GpuTickerItem,
  type RentalReservation,
} from './data/gpuData';
import {TopBar, type AuthUser} from './components/TopBar';
import {AutoScrollBar} from './components/AutoScrollBar';
import {AuthModal} from './components/AuthModal';
import {RentGpuModal} from './components/RentGpuModal';
import {XtensorLogo} from './components/XtensorLogo';
import {HomePage, type PageRoute} from './pages/HomePage';
import {ComputePage} from './pages/ComputePage';
import {DownloadPage} from './pages/DownloadPage';
import {AboutPage} from './pages/AboutPage';
import {CareersPage, OPEN_ROLES} from './pages/CareersPage';
import {ContactPage} from './pages/ContactPage';

const STORAGE_USER_KEY = 'xtensor_auth_user';
const STORAGE_RESERVATIONS_KEY = 'xtensor_reservations';
const STORAGE_QUOTE_KEY = 'xtensor_last_quote';

const VALID_PAGES: PageRoute[] = ['home', 'compute', 'download', 'about', 'careers', 'contact'];

const PRIMARY_ORIGIN = 'https://xtensor.de';
const CLOUD_ORIGIN = 'https://cloudservices.xtensor.de';

type PageSeoConfig = {
  label: string;
  title: string;
  description: string;
  keywords: string;
  canonicalOrigin: string;
  alternateOrigin: string;
};

const PAGE_SEO: Record<PageRoute, PageSeoConfig> = {
  home: {
    label: 'Home',
    title: 'Xtensor — Virtual Cloud for Hosting & Training',
    description:
      'Virtual cloud compute for hosting and training on xtensor.de and cloudservices.xtensor.de. Explore tiers, join the waitlist, and download Xtensor Terminal.',
    keywords:
      'Xtensor, xtensor.de, cloudservices.xtensor.de, virtual cloud, model hosting, training infrastructure, Xtensor Terminal',
    canonicalOrigin: PRIMARY_ORIGIN,
    alternateOrigin: CLOUD_ORIGIN,
  },
  compute: {
    label: 'Compute',
    title: 'Compute Catalog & Waitlist — Xtensor Cloud Services',
    description:
      'Browse Standard hosting and Enterprise training pools on cloudservices.xtensor.de. All tiers are reserved or busy—join the priority waitlist for access.',
    keywords:
      'cloudservices.xtensor.de, virtual compute catalog, hosting pools, training tiers, compute waitlist, Xtensor Cloud Services',
    canonicalOrigin: CLOUD_ORIGIN,
    alternateOrigin: PRIMARY_ORIGIN,
  },
  download: {
    label: 'Download',
    title: 'Download Xtensor Terminal — Windows & Linux',
    description:
      'Download Xtensor Terminal for Windows and Linux via xtensor.de. Desktop installers require a signed-in account with approved download privilege.',
    keywords:
      'Xtensor Terminal, xtensor.de download, Windows installer, Linux desktop app, virtual cloud client',
    canonicalOrigin: PRIMARY_ORIGIN,
    alternateOrigin: CLOUD_ORIGIN,
  },
  about: {
    label: 'About',
    title: 'About Xtensor — Virtual Cloud Infrastructure',
    description:
      'Learn how xtensor.de and cloudservices.xtensor.de deliver virtual cloud infrastructure for hosting and training across the US, Europe, and India.',
    keywords:
      'about Xtensor, xtensor.de, cloudservices.xtensor.de, virtual cloud infrastructure, global regions',
    canonicalOrigin: PRIMARY_ORIGIN,
    alternateOrigin: CLOUD_ORIGIN,
  },
  careers: {
    label: 'Careers',
    title: 'Remote Careers at Xtensor — Skills Over Degrees',
    description:
      'Explore fully remote roles at xtensor.de across North America, the UK, and Europe. We value proven skills and real-world experience over degrees.',
    keywords:
      'Xtensor careers, remote engineering jobs, no degree required, skills over degrees, North America, UK, Europe',
    canonicalOrigin: PRIMARY_ORIGIN,
    alternateOrigin: CLOUD_ORIGIN,
  },
  contact: {
    label: 'Contact',
    title: 'Contact & Capacity Requests — Xtensor',
    description:
      'Contact capacity@xtensor.de to request dedicated virtual pools on cloudservices.xtensor.de, private networking, annual invoicing, or download access.',
    keywords:
      'contact Xtensor, capacity@xtensor.de, dedicated virtual pools, private networking, cloudservices.xtensor.de',
    canonicalOrigin: PRIMARY_ORIGIN,
    alternateOrigin: CLOUD_ORIGIN,
  },
};

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if ((VALID_PAGES as string[]).includes(hash)) {
    return hash as PageRoute;
  }
  const pathSegment = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if ((VALID_PAGES as string[]).includes(pathSegment)) {
    return pathSegment as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => getPageFromHash());
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  const [tierFilter, setTierFilter] = useState<GpuTier>('All');
  const [billing, setBilling] = useState<BillingPeriod>('hourly');
  const [selectedGpu, setSelectedGpu] = useState<GpuSpec | null>(null);
  const [reservations, setReservations] = useState<RentalReservation[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Contact quote form state
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [tierInterest, setTierInterest] = useState('Starter Compute — Model Hosting');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[activePage];
    const hashSuffix = activePage === 'home' ? '' : `#${activePage}`;
    const canonicalUrl = `${seo.canonicalOrigin}/${hashSuffix}`;
    const alternateUrl = `${seo.alternateOrigin}/${hashSuffix}`;
    const isCloudSubdomain = window.location.hostname === 'cloudservices.xtensor.de';
    const activeOrigin = isCloudSubdomain ? CLOUD_ORIGIN : PRIMARY_ORIGIN;
    const activeUrl = `${activeOrigin}/${hashSuffix}`;
    const ogImageUrl = `${seo.canonicalOrigin}/og-xtensor.jpg`;
    const activeDomain = seo.canonicalOrigin.replace(/^https?:\/\//, '');

    document.title = seo.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    const setLink = (selector: string, href: string, extra?: {rel?: string; hreflang?: string; title?: string}) => {
      let el = document.querySelector<HTMLLinkElement>(selector);
      if (!el) {
        el = document.createElement('link');
        if (extra?.rel) el.rel = extra.rel;
        if (extra?.hreflang) el.hreflang = extra.hreflang;
        document.head.appendChild(el);
      }
      el.href = href;
      if (extra?.title) el.title = extra.title;
    };

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[name="keywords"]', seo.keywords);
    setMeta(
      'meta[property="og:site_name"]',
      activePage === 'compute' ? 'Xtensor Cloud Services' : 'Xtensor'
    );
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', activeUrl);
    setMeta('meta[property="og:image"]', ogImageUrl);
    setMeta('meta[property="og:image:secure_url"]', ogImageUrl);
    setMeta('meta[name="twitter:domain"]', activeDomain);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
    setMeta('meta[name="twitter:url"]', activeUrl);
    setMeta('meta[name="twitter:image"]', ogImageUrl);

    setLink('link[rel="canonical"]', canonicalUrl, {rel: 'canonical'});
    setLink('link[rel="alternate"][hreflang="en"]', canonicalUrl, {rel: 'alternate', hreflang: 'en'});
    setLink('link[rel="alternate"][hreflang="x-default"]', canonicalUrl, {
      rel: 'alternate',
      hreflang: 'x-default',
    });

    let altDomain = document.querySelector<HTMLLinkElement>('link[rel="alternate"][data-xtensor-alt]');
    if (!altDomain) {
      altDomain = document.createElement('link');
      altDomain.rel = 'alternate';
      altDomain.setAttribute('data-xtensor-alt', 'true');
      document.head.appendChild(altDomain);
    }
    altDomain.href = alternateUrl;
    altDomain.title =
      seo.alternateOrigin === CLOUD_ORIGIN ? 'Xtensor Cloud Services' : 'Xtensor';

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Xtensor',
        item: `${PRIMARY_ORIGIN}/`,
      },
    ];
    if (activePage !== 'home') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.label,
        item: canonicalUrl,
      });
    }

    const pageType =
      activePage === 'about'
        ? 'AboutPage'
        : activePage === 'careers'
          ? 'CollectionPage'
          : activePage === 'contact'
            ? 'ContactPage'
            : 'WebPage';

    const graph: Record<string, unknown>[] = [
      {
        '@type': pageType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: seo.title,
        description: seo.description,
        inLanguage: 'en',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
          width: 1376,
          height: 768,
        },
        isPartOf: {
          '@id':
            seo.canonicalOrigin === CLOUD_ORIGIN
              ? `${CLOUD_ORIGIN}/#website`
              : `${PRIMARY_ORIGIN}/#website`,
        },
        about: {'@id': `${PRIMARY_ORIGIN}/#organization`},
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
    ];

    if (activePage === 'compute') {
      graph.push({
        '@type': 'Service',
        '@id': `${CLOUD_ORIGIN}/#compute-service`,
        name: 'Xtensor Cloud Services Compute Pools',
        serviceType: 'Virtual Cloud Compute for Hosting and Training',
        url: `${CLOUD_ORIGIN}/#compute`,
        provider: {'@id': `${PRIMARY_ORIGIN}/#organization`},
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Xtensor Cloud Services Compute Catalog',
          url: `${CLOUD_ORIGIN}/#compute`,
          itemListElement: GPU_CATALOG.map((tier) => ({
            '@type': 'Offer',
            name: tier.model,
            category: tier.tier,
            description: `${tier.bestFor} (${tier.status})`,
            price: tier.hourlyRate.toFixed(2),
            priceCurrency: 'USD',
            availability: 'https://schema.org/PreOrder',
            url: `${CLOUD_ORIGIN}/#compute`,
          })),
        },
      });
    }

    if (activePage === 'download') {
      graph.push({
        '@type': 'SoftwareApplication',
        '@id': `${PRIMARY_ORIGIN}/#terminal-app`,
        name: 'Xtensor Terminal',
        url: `${PRIMARY_ORIGIN}/#download`,
        downloadUrl: `${PRIMARY_ORIGIN}/#download`,
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: 'Virtual Cloud Client',
        operatingSystem: 'Windows 10, Windows 11, Linux (Debian, Ubuntu, Fedora, RHEL, AppImage)',
        description:
          'Desktop client for Windows and Linux. Available exclusively to signed-in Xtensor accounts with approved download privilege.',
        publisher: {'@id': `${PRIMARY_ORIGIN}/#organization`},
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/LimitedAvailability',
        },
      });
    }

    if (activePage === 'careers') {
      const regionMap = [
        {'@type': 'Country', name: 'United States'},
        {'@type': 'Country', name: 'Canada'},
        {'@type': 'Country', name: 'United Kingdom'},
        {'@type': 'Place', name: 'Europe'},
      ];
      OPEN_ROLES.forEach((role) => {
        graph.push({
          '@type': 'JobPosting',
          title: role.title,
          description: `${role.summary} Requirements: ${role.requirements.join('; ')}. We value skills and experience over formal degrees.`,
          employmentType: 'FULL_TIME',
          datePosted: '2026-12-01',
          validThrough: '2027-06-30',
          jobLocationType: 'TELECOMMUTE',
          applicantLocationRequirements: regionMap,
          educationRequirements: {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'no formal degree required',
          },
          hiringOrganization: {
            '@type': 'Organization',
            name: 'Xtensor',
            sameAs: `${PRIMARY_ORIGIN}/`,
            logo: `${PRIMARY_ORIGIN}/og-xtensor.jpg`,
          },
          directApply: true,
          url: `${PRIMARY_ORIGIN}/#careers`,
          identifier: {
            '@type': 'PropertyValue',
            name: 'Xtensor',
            value: role.id,
          },
        });
      });
    }

    let schemaScript = document.getElementById('xtensor-page-schema') as HTMLScriptElement | null;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'xtensor-page-schema';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [activePage]);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_USER_KEY);
      if (savedUser) setUser(JSON.parse(savedUser) as AuthUser);

      const savedReservations = localStorage.getItem(STORAGE_RESERVATIONS_KEY);
      if (savedReservations) {
        setReservations(JSON.parse(savedReservations) as RentalReservation[]);
      }

      const savedQuote = localStorage.getItem(STORAGE_QUOTE_KEY);
      if (savedQuote) setSubmittedAt(savedQuote);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const navigate = (page: PageRoute) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const persistReservations = (next: RentalReservation[]) => {
    setReservations(next);
    try {
      localStorage.setItem(STORAGE_RESERVATIONS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const handleAuthSuccess = (signedInUser: AuthUser) => {
    setUser(signedInUser);
    try {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(signedInUser));
    } catch {
      // Ignore storage errors
    }
    if (!fullName) setFullName(signedInUser.name);
    if (!workEmail) setWorkEmail(signedInUser.email);
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_USER_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectTicker = (item: GpuTickerItem) => {
    if (item.targetType === 'gpu') {
      const match = GPU_CATALOG.find((g) => g.id === item.targetId);
      if (match) setSelectedGpu(match);
      return;
    }
    if ((VALID_PAGES as string[]).includes(item.targetId)) {
      navigate(item.targetId as PageRoute);
    }
  };

  const handleReserve = (reservation: RentalReservation) => {
    persistReservations([reservation, ...reservations]);
    navigate('compute');
  };

  const handleReleaseReservation = (id: string) => {
    persistReservations(reservations.filter((r) => r.id !== id));
  };

  const handleCopySsh = async (id: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (fullName.trim().length < 2) {
      setFormError('Please enter your name so an infrastructure engineer can follow up.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (notes.trim().length < 10) {
      setFormError('Please note your expected workload, region, or capacity needs.');
      return;
    }

    const timestamp = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    setSubmittedAt(timestamp);
    try {
      localStorage.setItem(STORAGE_QUOTE_KEY, timestamp);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#f8f9fb] text-[#0a0e1a] flex flex-col">
      {/* Persistent thin sticky top bar with left Xtensor logo, centered navbar, and right login/signup controls */}
      <TopBar
        activePage={activePage}
        onNavigate={navigate}
        user={user}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
      />

      {/* Persistent auto-scrolling ticker bar directly beneath the thin top bar */}
      <AutoScrollBar items={GPU_TICKER_ITEMS} onSelectItem={handleSelectTicker} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            reservations={reservations}
            copiedId={copiedId}
            onNavigate={navigate}
            onCopySsh={handleCopySsh}
            onReleaseReservation={handleReleaseReservation}
          />
        )}

        {activePage === 'compute' && (
          <ComputePage
            tierFilter={tierFilter}
            onTierFilterChange={setTierFilter}
            billing={billing}
            onBillingChange={setBilling}
            onSelectGpu={setSelectedGpu}
            reservations={reservations}
            copiedId={copiedId}
            onCopySsh={handleCopySsh}
            onReleaseReservation={handleReleaseReservation}
          />
        )}

        {activePage === 'download' && (
          <DownloadPage
            user={user}
            onOpenAuth={handleOpenAuth}
            onRequestAccess={() => {
              setNotes('Requesting download privilege approval for Xtensor Terminal (Windows / Linux).');
              navigate('contact');
            }}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onNavigateCompute={() => navigate('compute')}
            onNavigateContact={() => navigate('contact')}
          />
        )}

        {activePage === 'careers' && <CareersPage />}

        {activePage === 'contact' && (
          <ContactPage
            fullName={fullName}
            onFullNameChange={setFullName}
            workEmail={workEmail}
            onWorkEmailChange={setWorkEmail}
            tierInterest={tierInterest}
            onTierInterestChange={setTierInterest}
            notes={notes}
            onNotesChange={setNotes}
            formError={formError}
            submittedAt={submittedAt}
            onSubmit={handleQuoteSubmit}
            onResetSubmitted={() => {
              setSubmittedAt(null);
              setNotes('');
              try {
                localStorage.removeItem(STORAGE_QUOTE_KEY);
              } catch {
                // Ignore storage errors
              }
            }}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#d9dde6] bg-[#f8f9fb] py-6 sm:py-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525969]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] rounded"
            >
              <XtensorLogo compact />
            </button>
            <span aria-hidden="true">·</span>
            <span>© 2026 Xtensor. Virtual cloud for hosting &amp; training.</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="inline-flex items-center gap-2">
              <a
                href="https://xtensor.de/"
                className="hover:text-[#0a0e1a] transition-colors"
              >
                xtensor.de
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="https://cloudservices.xtensor.de/"
                className="hover:text-[#0a0e1a] transition-colors"
              >
                cloudservices.xtensor.de
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-5">
            {(['compute', 'download', 'about', 'careers', 'contact'] as const).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => navigate(page)}
                className={`capitalize transition-colors cursor-pointer ${
                  activePage === page ? 'text-[#0a0e1a] font-medium' : 'hover:text-[#0a0e1a]'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleOpenAuth('login')}
              className="hover:text-[#0a0e1a] transition-colors cursor-pointer"
            >
              Client login
            </button>
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <RentGpuModal
        gpu={selectedGpu}
        initialBilling={billing}
        onClose={() => setSelectedGpu(null)}
        onReserve={handleReserve}
      />
    </div>
  );
}
