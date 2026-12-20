import {ArrowRight} from 'lucide-react';
import {HERO_CLUSTER_IMAGE} from '../data/gpuData';
import {SafeImage} from '../components/SafeImage';

interface AboutPageProps {
  onNavigateCompute: () => void;
  onNavigateContact: () => void;
}

const PRINCIPLES = [
  {
    number: '01.',
    title: 'Predictable pricing before launch',
    description:
      'Every virtual tier lists a clear hourly, daily, and monthly rate upfront with zero hidden egress fees or surprise networking charges.',
  },
  {
    number: '02.',
    title: 'Right-sized capacity for every stage',
    description:
      'Teams should never overpay for enterprise training clusters just to keep a lightweight API online. Our catalog separates everyday hosting from large-scale training cleanly.',
  },
  {
    number: '03.',
    title: 'Clean environments without lock-in',
    description:
      'Standard Linux runtimes, open container tooling, and direct shell access ensure your workflows stay portable across teams and environments.',
  },
  {
    number: '04.',
    title: 'Engineering-led operations',
    description:
      'When you submit a capacity question, you speak directly with the engineers who operate the zones and maintain network reliability.',
  },
];

const MILESTONES = [
  {value: '2022', label: 'Founded', note: 'San Francisco & Bengaluru'},
  {value: '4 zones', label: 'Active regions', note: 'US, Europe & India'},
  {value: '99.98%', label: 'Measured uptime', note: 'Rolling 12-month average'},
  {value: '24/7', label: 'Zone monitoring', note: 'Automated failover & alerts'},
];

export function AboutPage({onNavigateCompute, onNavigateContact}: AboutPageProps) {
  return (
    <div className="bg-[#f8f9fb] min-h-[70vh]">
      {/* Intro split */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#525969]">About Xtensor</p>
              <h1 className="mt-2 sm:mt-3 text-[1.75rem] sm:text-[clamp(2rem,3.6vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.12] sm:leading-[1.08] text-[#0a0e1a] [text-wrap:balance]">
                Quiet, dependable cloud infrastructure built for modern engineering teams.
              </h1>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-base text-[#525969] leading-[1.62] sm:leading-[1.68] max-w-[54ch]">
                Xtensor started with a straightforward goal: remove the friction and billing
                complexity of spinning up virtual compute for model hosting and training. Whether a
                team needs a single node for an afternoon experiment or reserved enterprise capacity
                across regions, the workflow stays fast, transparent, and consistent.
              </p>
            </div>

            <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onNavigateCompute}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] h-10 px-5 text-sm font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore compute tiers</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="text-sm font-medium text-[#0a0e1a] hover:text-[#163bbf] underline underline-offset-4 decoration-[#d9dde6] hover:decoration-[#163bbf] transition-colors cursor-pointer py-1.5 sm:py-0 text-center sm:text-left"
              >
                Contact our team
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[210px] sm:min-h-[260px] aspect-[16/10] lg:aspect-auto w-full overflow-hidden rounded-lg border border-[#d9dde6] bg-[#eef0f4]">
              <SafeImage
                src={HERO_CLUSTER_IMAGE.url}
                alt="Xtensor clean compute facility aisle with balanced lighting and structured cabling"
                fallbackTitle="Xtensor Cloud Operations"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Metrics strip */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#d9dde6] grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 sm:gap-8">
          {MILESTONES.map((item) => (
            <div key={item.label}>
              <div className="font-mono tabular-nums text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight text-[#0a0e1a]">
                {item.value}
              </div>
              <div className="mt-1 text-[13px] sm:text-sm font-medium text-[#0a0e1a]">{item.label}</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-[#525969]">{item.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Operating principles */}
      <section className="border-t border-[#d9dde6] bg-[#eef0f4]/50 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0e1a]">
                Operating principles
              </h2>
              <p className="mt-3 text-sm text-[#525969] leading-relaxed max-w-sm">
                The standards guiding how we design pricing, provision virtual nodes, and support
                production workloads.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#d9dde6] border-t border-b border-[#d9dde6]">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono tabular-nums text-xs text-[#525969]">
                      {item.number}
                    </span>
                    <h3 className="text-base font-semibold text-[#0a0e1a]">{item.title}</h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-[#525969] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional offices strip */}
      <section className="border-t border-[#d9dde6] py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-[#0a0e1a]">United States</h3>
            <p className="mt-1.5 text-sm text-[#525969] leading-relaxed">
              San Francisco engineering desk and primary Oregon &amp; Virginia compute zones.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0a0e1a]">Europe</h3>
            <p className="mt-1.5 text-sm text-[#525969] leading-relaxed">
              Frankfurt operations hub supporting European residency and low-latency serving.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0a0e1a]">India</h3>
            <p className="mt-1.5 text-sm text-[#525969] leading-relaxed">
              Bengaluru platform team and Mumbai zone serving high-growth engineering teams.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
