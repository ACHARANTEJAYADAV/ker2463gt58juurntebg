import {Copy, Check, Trash2, Terminal} from 'lucide-react';
import {
  GPU_CATALOG,
  getDiscountedRate,
  type BillingPeriod,
  type GpuSpec,
  type GpuTier,
  type RentalReservation,
} from '../data/gpuData';

interface ComputePageProps {
  tierFilter: GpuTier;
  onTierFilterChange: (tier: GpuTier) => void;
  billing: BillingPeriod;
  onBillingChange: (billing: BillingPeriod) => void;
  onSelectGpu: (gpu: GpuSpec) => void;
  reservations: RentalReservation[];
  copiedId: string | null;
  onCopySsh: (id: string, command: string) => void;
  onReleaseReservation: (id: string) => void;
}

const TIER_FILTERS: {id: GpuTier; label: string}[] = [
  {id: 'All', label: 'All Tiers'},
  {id: 'Standard', label: 'Standard Hosting'},
  {id: 'Enterprise', label: 'Enterprise Training'},
];

export function ComputePage({
  tierFilter,
  onTierFilterChange,
  billing,
  onBillingChange,
  onSelectGpu,
  reservations,
  copiedId,
  onCopySsh,
  onReleaseReservation,
}: ComputePageProps) {
  const filteredGpus =
    tierFilter === 'All'
      ? GPU_CATALOG
      : GPU_CATALOG.filter((gpu) => gpu.tier === tierFilter);

  return (
    <div className="bg-[#f8f9fb] py-8 sm:py-12 lg:py-16 min-h-[70vh]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-[#d9dde6]">
          <div>
            <p className="text-xs font-medium text-[#525969]">Compute catalog</p>
            <h1 className="mt-1.5 sm:mt-2 text-[1.65rem] sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.15] text-[#0a0e1a]">
              Virtual hosting &amp; training tiers
            </h1>
            <p className="mt-2 text-[13px] sm:text-sm text-[#525969] max-w-2xl leading-relaxed">
              All Standard hosting and Enterprise training pools are currently reserved or busy.
              Select any tier below to configure requirements and join the priority waitlist.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
            <div
              role="tablist"
              aria-label="Filter compute tiers"
              className="flex items-center gap-1 p-1 bg-[#e5e8ef] rounded-md overflow-x-auto max-w-full"
            >
              {TIER_FILTERS.map((tab) => {
                const active = tierFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onTierFilterChange(tab.id)}
                    className={`flex-1 sm:flex-none px-2.5 sm:px-3 py-2 sm:py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] ${
                      active
                        ? 'bg-white text-[#0a0e1a] shadow-sm'
                        : 'text-[#525969] hover:text-[#0a0e1a]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tablist"
              aria-label="Billing term"
              className="grid grid-cols-3 sm:flex items-center gap-1 p-1 bg-[#e5e8ef] rounded-md"
            >
              {(
                [
                  {id: 'hourly', label: 'Hourly'},
                  {id: 'daily', label: 'Daily'},
                  {id: 'monthly', label: 'Monthly'},
                ] as const
              ).map((term) => {
                const active = billing === term.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onBillingChange(term.id)}
                    className={`px-2.5 py-2 sm:py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] ${
                      active
                        ? 'bg-[#0a0e1a] text-white'
                        : 'text-[#525969] hover:text-[#0a0e1a]'
                    }`}
                  >
                    {term.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile stacked cards (< md) */}
        <div className="mt-6 space-y-3 md:hidden">
          {filteredGpus.map((gpu) => {
            const price = getDiscountedRate(gpu.hourlyRate, billing);
            return (
              <div
                key={gpu.id}
                className="bg-white border border-[#d9dde6] rounded-lg p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[15px] font-semibold text-[#0a0e1a]">{gpu.model}</div>
                    <div className="mt-0.5 text-xs text-[#525969]">
                      {gpu.tier} · {gpu.fp16Tflops}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono tabular-nums text-base font-semibold text-[#0a0e1a]">
                      {price.amount}
                    </span>
                    <span className="text-[11px] text-[#525969]">{price.unit}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#d9dde6] text-xs">
                  <div>
                    <span className="text-[#525969]">Memory: </span>
                    <span className="font-mono tabular-nums font-medium text-[#0a0e1a]">{gpu.vram}</span>
                  </div>
                  <div>
                    <span className="text-[#525969]">Status: </span>
                    <span
                      className={`font-medium ${
                        gpu.status === 'Reserved' ? 'text-[#8a4b08]' : 'text-[#a1261a]'
                      }`}
                    >
                      {gpu.status}
                    </span>
                  </div>
                  <div className="col-span-2 text-[#525969]">
                    {gpu.vcpusPerGpu} vCPU · {gpu.ramGbPerGpu} GB RAM · {gpu.interconnect}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectGpu(gpu)}
                  className="w-full min-h-[42px] text-xs font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf]"
                >
                  Join waitlist
                </button>
              </div>
            );
          })}
        </div>

        {/* Desktop specification table (>= md) */}
        <div className="hidden md:block mt-8 bg-white border border-[#d9dde6] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-[#d9dde6] bg-[#f8f9fb] text-xs font-medium text-[#525969]">
                  <th className="py-3.5 pl-6 pr-4 font-medium">Compute Tier</th>
                  <th className="py-3.5 px-4 font-medium">Memory</th>
                  <th className="py-3.5 px-4 font-medium">Workload Class</th>
                  <th className="py-3.5 px-4 font-medium">Network Fabric</th>
                  <th className="py-3.5 px-4 font-medium">Status</th>
                  <th className="py-3.5 px-4 font-medium text-right">Price</th>
                  <th className="py-3.5 pl-4 pr-6 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9dde6]">
                {filteredGpus.map((gpu) => {
                  const price = getDiscountedRate(gpu.hourlyRate, billing);
                  return (
                    <tr key={gpu.id} className="hover:bg-[#f8f9fb]/80 transition-colors">
                      <td className="py-4 pl-6 pr-4">
                        <div className="text-sm font-semibold text-[#0a0e1a]">{gpu.model}</div>
                        <div className="mt-0.5 text-xs text-[#525969]">
                          {gpu.tier} · {gpu.vcpusPerGpu} vCPU / {gpu.ramGbPerGpu} GB RAM
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-[#0a0e1a] font-mono tabular-nums whitespace-nowrap">
                        {gpu.vram}
                        <div className="text-[11px] font-sans text-[#525969]">
                          {gpu.memoryType}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs text-[#0a0e1a] whitespace-nowrap">
                        {gpu.fp16Tflops}
                      </td>
                      <td className="py-4 px-4 text-xs text-[#525969] whitespace-nowrap">
                        {gpu.interconnect}
                      </td>
                      <td className="py-4 px-4 text-xs whitespace-nowrap">
                        <span
                          className={`font-semibold ${
                            gpu.status === 'Reserved' ? 'text-[#8a4b08]' : 'text-[#a1261a]'
                          }`}
                        >
                          {gpu.status}
                        </span>
                        <span className="text-[#525969] ml-1.5">· 0 open</span>
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <span className="font-mono tabular-nums text-base font-semibold text-[#0a0e1a]">
                          {price.amount}
                        </span>
                        <span className="text-xs text-[#525969]">{price.unit}</span>
                      </td>
                      <td className="py-4 pl-4 pr-6 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectGpu(gpu)}
                          className="h-8 px-3.5 text-xs font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#163bbf]"
                        >
                          Join waitlist
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-3 text-xs text-[#525969]">
          Daily plans apply a 12% discount; monthly reservations apply a 28% discount. All virtual
          nodes include zero egress charges and isolated local NVMe scratch storage.
        </p>

        {/* Active deployed virtual environments */}
        {reservations.length > 0 && (
          <div id="reservations" className="mt-12 bg-white border border-[#d9dde6] rounded-lg p-6">
            <h2 className="text-base font-semibold text-[#0a0e1a]">
              Waitlist requests ({reservations.length})
            </h2>
            <p className="text-xs text-[#525969] mt-0.5 mb-4">
              All capacity is currently reserved or busy. Requests below are saved locally in your
              browser session.
            </p>
            <div className="divide-y divide-[#d9dde6] border-t border-[#d9dde6]">
              {reservations.map((res) => (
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
        )}
      </div>
    </div>
  );
}
