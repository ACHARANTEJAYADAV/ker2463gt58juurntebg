import {ArrowRight, ArrowUpRight, Copy, Check, Trash2, Terminal} from 'lucide-react';
import {
  HERO_CLUSTER_IMAGE,
  REMOTE_METRICS,
  type RentalReservation,
} from '../data/gpuData';
import {SafeImage} from '../components/SafeImage';

export type PageRoute = 'home' | 'compute' | 'download' | 'about' | 'careers' | 'contact';

interface HomePageProps {
  reservations: RentalReservation[];
  copiedId: string | null;
  onNavigate: (page: PageRoute) => void;
  onCopySsh: (id: string, command: string) => void;
  onReleaseReservation: (id: string) => void;
}

const OVERVIEW_LINKS: {
  page: PageRoute;
  index: string;
  title: string;
  description: string;
  action: string;
}[] = [
  {
    page: 'compute',
    index: '01.',
    title: 'Virtual Compute Catalog',
    description:
      'Compare Standard hosting and Enterprise training nodes with flexible hourly, daily, or monthly billing.',
    action: 'Open catalog',
  },
  {
    page: 'careers',
    index: '02.',
    title: 'Careers at Xtensor',
    description:
      'Join our fully remote engineering, infrastructure, and product teams across North America, the UK, and Europe.',
    action: 'View open roles',
  },
  {
    page: 'about',
    index: '03.',
    title: 'About Xtensor',
    description:
      'Learn how our team builds predictable virtual infrastructure across North America, Europe, and India.',
    action: 'Read our story',
  },
];

export function HomePage({
  reservations,
  copiedId,
  onNavigate,
  onCopySsh,
  onReleaseReservation,
}: HomePageProps) {
  return (
    <div className="bg-[#f8f9fb]">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#525969] tracking-[0.01em]">
                Virtual cloud · US, Europe &amp; India
              </p>
              <h1 className="mt-3 sm:mt-4 text-[clamp(1.85rem,6vw,3.75rem)] font-semibold tracking-[-0.03em] leading-[1.1] sm:leading-[1.06] text-[#0a0e1a] [text-wrap:balance]">
                Virtual infrastructure for hosting and training.
              </h1>
              <p className="mt-4 sm:mt-6 text-[15px] sm:text-base text-[#525969] leading-[1.6] sm:leading-[1.65] max-w-[46ch]">
                Launch dedicated virtual environments sized for everyday model hosting and
                lightweight jobs, or scale up to high-capacity enterprise capacity for distributed
                training. Flexible billing with zero egress fees.
              </p>
            </div>

            <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => onNavigate('compute')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 text-sm font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] focus-visible:outline-offset-2"
              >
                <span>Explore compute tiers</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-medium text-[#0a0e1a] hover:text-[#163bbf] underline underline-offset-4 decoration-[#d9dde6] hover:decoration-[#163bbf] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5 sm:py-0 text-center sm:text-left focus-visible:outline-2 focus-visible:outline-[#163bbf]"
              >
                Request cluster quote
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[210px] sm:min-h-[340px] lg:min-h-[380px] aspect-[16/10] lg:aspect-auto w-full overflow-hidden rounded-lg border border-[#d9dde6] bg-[#eef0f4]">
              <SafeImage
                src={HERO_CLUSTER_IMAGE.url}
                alt={HERO_CLUSTER_IMAGE.alt}
                fallbackTitle="Xtensor Virtual Compute Infrastructure"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-column tabular proof strip below hero split */}
        <div className="mt-10 sm:mt-12 lg:mt-16 pt-6 sm:pt-8 border-t border-[#d9dde6] grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 sm:gap-8">
          {REMOTE_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="font-mono tabular-nums text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight text-[#0a0e1a]">
                {metric.value}
              </div>
              <div className="mt-1 text-[13px] sm:text-sm font-medium text-[#0a0e1a]">{metric.label}</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-[#525969]">{metric.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Active deployed environments summary if present */}
      {reservations.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-white border border-[#d9dde6] rounded-lg p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#d9dde6]">
              <div>
                <h2 className="text-base font-semibold text-[#0a0e1a]">
                  Waitlist requests ({reservations.length})
                </h2>
                <p className="text-xs text-[#525969] mt-0.5">
                  All current capacity is reserved or busy. Saved locally in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('compute')}
                className="text-xs font-medium text-[#163bbf] hover:underline cursor-pointer"
              >
                View compute status
              </button>
            </div>
            <div className="divide-y divide-[#d9dde6]">
              {reservations.slice(0, 3).map((res) => (
                <div
                  key={res.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-semibold text-[#0a0e1a]">
                        {res.count}× {res.model}
                      </span>
                      <span className="text-[#8a92a2]" aria-hidden="true">·</span>
                      <span className="text-[#525969]">{res.region}</span>
                      <span className="text-[#8a92a2]" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums font-medium text-[#0a0e1a]">
                        {res.estimatedRateLabel}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#525969]">
                      <span>{res.image}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[#0a0e1a] inline-flex items-center gap-1.5">
                        <Terminal className="w-3 h-3" aria-hidden="true" />
                        {res.sshCommand}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onCopySsh(res.id, res.sshCommand)}
                      className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium text-[#0a0e1a] bg-[#f8f9fb] hover:bg-[#eef0f4] border border-[#d9dde6] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedId === res.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#154c33]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy SSH</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onReleaseReservation(res.id)}
                      aria-label={`Release ${res.model} reservation`}
                      className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium text-[#a1261a] hover:bg-[#fcecea] border border-[#f2c8c3] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Release</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clean directory routing to separate pages */}
      <section className="border-t border-[#d9dde6] bg-[#eef0f4]/55 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#d9dde6]">
            {OVERVIEW_LINKS.map((item, idx) => (
              <div
                key={item.page}
                className={`flex flex-col justify-between pt-6 md:pt-0 ${
                  idx > 0 ? 'md:pl-8' : ''
                }`}
              >
                <div>
                  <span className="font-mono tabular-nums text-xs text-[#525969]">{item.index}</span>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0a0e1a]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#525969] leading-relaxed">{item.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#0a0e1a] hover:text-[#163bbf] transition-colors self-start cursor-pointer"
                >
                  <span>{item.action}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
