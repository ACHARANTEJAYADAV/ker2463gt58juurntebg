import {useState, useEffect, FormEvent} from 'react';
import {ArrowUpRight, X, AlertCircle, CheckCircle2} from 'lucide-react';

type Department = 'All' | 'Engineering' | 'Infrastructure' | 'Product';

export interface OpenRole {
  id: string;
  title: string;
  department: Exclude<Department, 'All'>;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

const DEPARTMENTS: Department[] = ['All', 'Engineering', 'Infrastructure', 'Product'];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'staff-systems-eng',
    title: 'Staff Systems Engineer',
    department: 'Infrastructure',
    location: 'Remote · North America',
    type: 'Full-time',
    summary:
      'Design scheduling, provisioning, and isolation layers that bring virtual compute environments online in under a minute.',
    requirements: [
      'Experience with Linux kernel networking, namespaces, and container runtimes',
      'Strong production background in Go, Rust, or C++',
      'Comfort operating distributed systems across multiple regions',
    ],
  },
  {
    id: 'network-fabric-eng',
    title: 'Network & Fabric Engineer',
    department: 'Infrastructure',
    location: 'Remote · Europe',
    type: 'Full-time',
    summary:
      'Scale low-latency VPC peering, private interconnects, and regional backbone capacity for high-throughput hosting and training workloads.',
    requirements: [
      'Deep knowledge of BGP, routing automation, and software-defined overlays',
      'Hands-on debugging of throughput and packet loss under sustained load',
      'Experience with automated provisioning pipelines',
    ],
  },
  {
    id: 'platform-backend-eng',
    title: 'Senior Platform Engineer',
    department: 'Engineering',
    location: 'Remote · UK / Europe',
    type: 'Full-time',
    summary:
      'Build reliable metering, usage billing, access key management, and public APIs powering customer deployments.',
    requirements: [
      'Track record shipping high-availability TypeScript, Go, or Python services',
      'Experience designing idempotent billing or resource-accounting systems',
      'Strong instincts for crisp API design and observability',
    ],
  },
  {
    id: 'frontend-console-eng',
    title: 'Frontend Engineer, Cloud Console',
    department: 'Engineering',
    location: 'Remote · US / Canada',
    type: 'Full-time',
    summary:
      'Craft fast, uncluttered interfaces for configuring virtual compute tiers, monitoring deployments, and inspecting billing.',
    requirements: [
      'Fluency in React, TypeScript, and modern CSS architecture',
      'Sensitivity to typographic hierarchy, dense tables, and keyboard accessibility',
      'Experience delivering crisp web tools used daily by developers',
    ],
  },
  {
    id: 'product-designer',
    title: 'Senior Product Designer',
    department: 'Product',
    location: 'Remote · North America / Europe',
    type: 'Full-time',
    summary:
      'Own end-to-end flows across onboarding, compute configuration, and team workspace controls with high editorial clarity.',
    requirements: [
      'Portfolio demonstrating clear systems thinking on technical or developer tools',
      'Comfort partnering closely with engineers directly in code and prototypes',
      'Strong bias toward simple, legible interfaces over visual noise',
    ],
  },
];

const BENEFITS = [
  {
    number: '01.',
    title: 'Direct ownership',
    description:
      'Small teams own entire surfaces from architecture review through live operations, with short decision loops.',
  },
  {
    number: '02.',
    title: 'Transparent compensation',
    description:
      'Competitive base salary, meaningful equity, and clear leveling reviewed annually across all hubs.',
  },
  {
    number: '03.',
    title: 'Remote-first schedule',
    description:
      'Fully remote roles across North America, the UK, and Europe with async-friendly workflows and minimal standing meetings.',
  },
  {
    number: '04.',
    title: 'Skills and experience over degrees',
    description:
      'We do not require formal degrees for any role. We evaluate candidates on real systems built, hands-on problem solving, and proven experience.',
  },
];

const STORAGE_APPLICATIONS_KEY = 'xtensor_job_applications';

export function CareersPage() {
  const [department, setDepartment] = useState<Department>('All');
  const [selectedRole, setSelectedRole] = useState<OpenRole | null>(null);
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_APPLICATIONS_KEY);
      if (saved) setAppliedIds(JSON.parse(saved) as string[]);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!selectedRole) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRole(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedRole]);

  const openModal = (role: OpenRole) => {
    setSelectedRole(role);
    setError(null);
    setJustSubmitted(false);
  };

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    setError(null);

    if (applicantName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (coverNote.trim().length < 15) {
      setError('Please add a brief note on relevant work you have built.');
      return;
    }

    const updated = Array.from(new Set([...appliedIds, selectedRole.id]));
    setAppliedIds(updated);
    try {
      localStorage.setItem(STORAGE_APPLICATIONS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
    setJustSubmitted(true);
    setCoverNote('');
  };

  const filteredRoles =
    department === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === department);

  return (
    <div className="bg-[#f8f9fb] min-h-[70vh]">
      {/* Intro */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 pb-8 sm:pb-10 border-b border-[#d9dde6]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#525969]">Careers at Xtensor</p>
            <h1 className="mt-1.5 sm:mt-2 text-[1.75rem] sm:text-[clamp(2rem,3.6vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.12] sm:leading-[1.08] text-[#0a0e1a] [text-wrap:balance]">
              Help build calm, reliable infrastructure for hosting and training.
            </h1>
            <p className="mt-3 sm:mt-4 text-[14px] sm:text-base text-[#525969] leading-relaxed max-w-[58ch]">
              All open roles are fully remote across North America, the UK, and Europe. We value
              skills and experience over degrees—no formal degree is required for any position.
            </p>
          </div>

          <div className="font-mono tabular-nums text-sm text-[#525969] shrink-0">
            <span className="text-2xl font-medium text-[#0a0e1a] mr-2">{OPEN_ROLES.length}</span>
            open positions
          </div>
        </div>

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter open roles by department"
            className="flex items-center gap-1 p-1 bg-[#e5e8ef] rounded-md overflow-x-auto max-w-full"
          >
            {DEPARTMENTS.map((dept) => {
              const active = department === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDepartment(dept)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] ${
                    active
                      ? 'bg-white text-[#0a0e1a] shadow-sm'
                      : 'text-[#525969] hover:text-[#0a0e1a]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#525969]">
            General inquiries:{' '}
            <span className="font-medium text-[#0a0e1a]">careers@xtensor.de</span>
          </p>
        </div>

        {/* Roles list */}
        <div className="mt-6 divide-y divide-[#d9dde6] border-t border-b border-[#d9dde6]">
          {filteredRoles.map((role) => {
            const hasApplied = appliedIds.includes(role.id);
            return (
              <div
                key={role.id}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525969]">
                    <span>{role.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.type}</span>
                    {hasApplied && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#154c33]">Application saved</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#0a0e1a]">
                    {role.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#525969] max-w-2xl">{role.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(role)}
                  className={`inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[42px] sm:min-h-0 sm:h-9 px-4 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] ${
                    hasApplied
                      ? 'bg-[#eef0f4] text-[#0a0e1a] hover:bg-[#dfe3ec]'
                      : 'bg-[#0a0e1a] text-white hover:bg-[#163bbf]'
                  }`}
                >
                  <span>{hasApplied ? 'View role' : 'Apply now'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Working at Xtensor */}
      <section className="border-t border-[#d9dde6] bg-[#eef0f4]/50 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0e1a]">
                How we work
              </h2>
              <p className="mt-3 text-sm text-[#525969] leading-relaxed max-w-sm">
                Clear writing, low overhead, and teams empowered to solve hard infrastructure
                problems without layers of process.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#d9dde6] border-t border-b border-[#d9dde6]">
              {BENEFITS.map((item) => (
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

      {/* Role detail & application modal */}
      {selectedRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0e1a]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-modal-title"
          onClick={() => setSelectedRole(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#f8f9fb] border border-[#d9dde6] rounded-lg shadow-xl p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedRole(null)}
              aria-label="Close role dialog"
              className="absolute top-4 right-4 w-8 h-8 inline-flex items-center justify-center text-[#525969] hover:text-[#0a0e1a] hover:bg-[#eef0f4] rounded-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#525969] pr-8">
              <span>{selectedRole.department}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedRole.location}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedRole.type}</span>
            </div>
            <h2
              id="role-modal-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0a0e1a] pr-8"
            >
              {selectedRole.title}
            </h2>
            <p className="mt-3 text-sm text-[#525969] leading-relaxed">{selectedRole.summary}</p>

            <div className="mt-5 pt-5 border-t border-[#d9dde6]">
              <h3 className="text-xs font-semibold text-[#0a0e1a] mb-2">What we look for</h3>
              <ul className="space-y-1.5 text-sm text-[#525969] list-disc pl-5">
                {selectedRole.requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>

            {justSubmitted ? (
              <div className="mt-6 bg-[#e9f5ee] border border-[#b9dfc9] rounded-md p-4 flex items-start gap-2.5 text-sm text-[#154c33]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold">Application saved</div>
                  <p className="text-xs mt-1 leading-relaxed">
                    Thank you for applying for {selectedRole.title}. Our hiring team reviews new
                    submissions weekly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApply} className="mt-6 pt-5 border-t border-[#d9dde6] space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="apply-name" className="block text-xs font-medium text-[#0a0e1a] mb-1.5">
                      Full name
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Hannah Lind"
                      className="w-full h-10 px-3 text-sm bg-white border border-[#d9dde6] rounded-md text-[#0a0e1a] placeholder:text-[#8a92a2] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf]"
                    />
                  </div>
                  <div>
                    <label htmlFor="apply-email" className="block text-xs font-medium text-[#0a0e1a] mb-1.5">
                      Email
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="hannah@example.com"
                      className="w-full h-10 px-3 text-sm bg-white border border-[#d9dde6] rounded-md text-[#0a0e1a] placeholder:text-[#8a92a2] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="apply-link" className="block text-xs font-medium text-[#0a0e1a] mb-1.5">
                    LinkedIn, GitHub, or portfolio (optional)
                  </label>
                  <input
                    id="apply-link"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full h-10 px-3 text-sm bg-white border border-[#d9dde6] rounded-md text-[#0a0e1a] placeholder:text-[#8a92a2] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf]"
                  />
                </div>

                <div>
                  <label htmlFor="apply-note" className="block text-xs font-medium text-[#0a0e1a] mb-1.5">
                    Brief note on your experience
                  </label>
                  <textarea
                    id="apply-note"
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Share a system, product, or project you built. No degree required—tell us what you shipped."
                    className="w-full px-3 py-2 text-sm bg-white border border-[#d9dde6] rounded-md text-[#0a0e1a] placeholder:text-[#8a92a2] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf] resize-y"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 text-xs text-[#a1261a] bg-[#fcecea] border border-[#f2c8c3] rounded-md px-3 py-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full h-10 text-sm font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors cursor-pointer"
                >
                  Submit application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
