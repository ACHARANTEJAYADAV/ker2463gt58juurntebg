import {useEffect, useState} from 'react';
import {X, Terminal, ArrowRight} from 'lucide-react';
import {
  BASE_IMAGES,
  getDiscountedRate,
  type BillingPeriod,
  type GpuSpec,
  type RentalReservation,
} from '../data/gpuData';
import {SafeImage} from './SafeImage';

interface RentGpuModalProps {
  gpu: GpuSpec | null;
  initialBilling: BillingPeriod;
  onClose: () => void;
  onReserve: (reservation: RentalReservation) => void;
}

const COUNT_OPTIONS = [1, 2, 4, 8];

export function RentGpuModal({gpu, initialBilling, onClose, onReserve}: RentGpuModalProps) {
  const [count, setCount] = useState(1);
  const [region, setRegion] = useState('');
  const [image, setImage] = useState(BASE_IMAGES[0]);
  const [billing, setBilling] = useState<BillingPeriod>(initialBilling);

  useEffect(() => {
    if (!gpu) return;
    setCount(1);
    setRegion(gpu.regions[0] ?? 'US-West (Oregon)');
    setImage(BASE_IMAGES[0]);
    setBilling(initialBilling);
  }, [gpu, initialBilling]);

  useEffect(() => {
    if (!gpu) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gpu, onClose]);

  if (!gpu) return null;

  const rate = getDiscountedRate(gpu.hourlyRate, billing);
  const totalRateValue =
    billing === 'monthly'
      ? `$${Math.round(rate.numericHourly * 720 * count).toLocaleString('en-US')}`
      : billing === 'daily'
        ? `$${(rate.numericHourly * 24 * count).toFixed(2)}`
        : `$${(rate.numericHourly * count).toFixed(2)}`;

  const totalVcpus = gpu.vcpusPerGpu * count;
  const totalRam = gpu.ramGbPerGpu * count;
  const totalNvme = gpu.nvmeGbPerGpu * count;

  const handleConfirm = () => {
    const slug = region.toLowerCase().includes('frankfurt')
      ? 'eu-central'
      : region.toLowerCase().includes('mumbai')
        ? 'ap-south'
        : region.toLowerCase().includes('virginia')
          ? 'us-east'
          : 'us-west';
    const shortId = Math.floor(1000 + Math.random() * 9000);
    const reservation: RentalReservation = {
      id: `res-${gpu.id}-${Date.now()}`,
      gpuId: gpu.id,
      model: gpu.model,
      count,
      region,
      image,
      billing,
      estimatedRateLabel: `${totalRateValue}${rate.unit}`,
      sshCommand: `ssh root@${gpu.id}-${shortId}.${slug}.cloudservices.xtensor.de`,
      status: 'Waitlisted',
      createdAt: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    onReserve(reservation);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141413]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rent-gpu-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#f8f8f6] border border-[#dcdcd5] rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close instance configuration"
            className="absolute top-4 right-4 w-8 h-8 inline-flex items-center justify-center text-[#595954] hover:text-[#141413] hover:bg-[#efefe9] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff]"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center pb-6 border-b border-[#dcdcd5]">
            <div className="w-28 h-20 rounded-md overflow-hidden border border-[#dcdcd5] bg-[#efefe9] shrink-0">
              <SafeImage
                src={gpu.imageUrl}
                alt={gpu.imageAlt}
                fallbackTitle={gpu.model}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 pr-6">
              <div className="text-xs text-[#595954]">
                {gpu.tier} node · {gpu.vram} {gpu.memoryType} ·{' '}
                <span
                  className={`font-semibold ${
                    gpu.status === 'Reserved' ? 'text-[#8a4b08]' : 'text-[#a1261a]'
                  }`}
                >
                  {gpu.status}
                </span>
              </div>
              <h2
                id="rent-gpu-title"
                className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[#141413]"
              >
                Join waitlist: {gpu.model}
              </h2>
              <p className="mt-1 text-xs text-[#595954]">
                This tier is currently {gpu.status.toLowerCase()}. Save your preferred configuration
                below to hold priority when capacity opens.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {/* Node Count */}
            <div>
              <label className="block text-xs font-medium text-[#141413] mb-2">
                Virtual node count
              </label>
              <div className="grid grid-cols-4 gap-2">
                {COUNT_OPTIONS.filter((n) => n <= gpu.maxCount).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCount(n)}
                    className={`h-9 text-xs font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff] ${
                      count === n
                        ? 'bg-[#141413] text-white border-[#141413]'
                        : 'bg-white text-[#141413] border-[#dcdcd5] hover:border-[#141413]'
                    }`}
                  >
                    {n}× Node
                  </button>
                ))}
              </div>
            </div>

            {/* Billing term */}
            <div>
              <label className="block text-xs font-medium text-[#141413] mb-2">
                Billing commitment
              </label>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#efefe9] rounded-md">
                {(
                  [
                    {id: 'hourly', label: 'Hourly'},
                    {id: 'daily', label: 'Daily (−12%)'},
                    {id: 'monthly', label: 'Monthly (−28%)'},
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setBilling(option.id)}
                    className={`h-8 text-xs font-medium rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff] ${
                      billing === option.id
                        ? 'bg-white text-[#141413] shadow-sm'
                        : 'text-[#595954] hover:text-[#141413]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Region & OS template */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="rent-region"
                  className="block text-xs font-medium text-[#141413] mb-1.5"
                >
                  Data center region
                </label>
                <select
                  id="rent-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm bg-white border border-[#dcdcd5] rounded-md text-[#141413] focus:outline-none focus:border-[#1b4dff] focus:ring-1 focus:ring-[#1b4dff]"
                >
                  {gpu.regions.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="rent-image"
                  className="block text-xs font-medium text-[#141413] mb-1.5"
                >
                  Software template
                </label>
                <select
                  id="rent-image"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm bg-white border border-[#dcdcd5] rounded-md text-[#141413] focus:outline-none focus:border-[#1b4dff] focus:ring-1 focus:ring-[#1b4dff]"
                >
                  {BASE_IMAGES.map((img) => (
                    <option key={img} value={img}>
                      {img}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* System allocation summary */}
            <div className="pt-4 border-t border-[#dcdcd5] flex flex-wrap items-center justify-between gap-3 text-xs text-[#595954]">
              <div className="flex items-center gap-2 font-mono tabular-nums">
                <Terminal className="w-3.5 h-3.5 text-[#141413]" aria-hidden="true" />
                <span>{totalVcpus} vCPU</span>
                <span aria-hidden="true">·</span>
                <span>{totalRam} GB RAM</span>
                <span aria-hidden="true">·</span>
                <span>{totalNvme >= 1000 ? `${(totalNvme / 1000).toFixed(1)} TB` : `${totalNvme} GB`} NVMe</span>
              </div>
              <span>Root SSH &amp; Jupyter ready</span>
            </div>

            {/* Summary & CTA */}
            <div className="bg-[#efefe9] rounded-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="text-xs text-[#595954]">Estimated rate</div>
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#141413]">
                  {totalRateValue}
                  <span className="text-sm font-normal text-[#595954]">{rate.unit}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex items-center justify-center gap-2 h-10 px-5 text-sm font-semibold text-white bg-[#141413] hover:bg-[#1b4dff] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff]"
              >
                <span>Join waitlist</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-[#595954]">
            All nodes are currently reserved or busy. Waitlist requests are saved locally and no
            payment card is charged.
          </p>
        </div>
      </div>
    </div>
  );
}
