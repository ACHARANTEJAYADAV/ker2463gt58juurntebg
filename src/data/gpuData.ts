export type GpuTier = 'All' | 'Standard' | 'Enterprise';
export type BillingPeriod = 'hourly' | 'daily' | 'monthly';
export type CapacityStatus = 'Reserved' | 'Busy';

export interface GpuSpec {
  id: string;
  model: string;
  tier: Exclude<GpuTier, 'All'>;
  status: CapacityStatus;
  vram: string;
  memoryType: string;
  fp16Tflops: string;
  tdp: string;
  interconnect: string;
  hourlyRate: number;
  vcpusPerGpu: number;
  ramGbPerGpu: number;
  nvmeGbPerGpu: number;
  bestFor: string;
  regions: string[];
  availableCount: number;
  imageUrl: string;
  imageAlt: string;
  maxCount: number;
}

export interface GpuTickerItem {
  id: string;
  label: string;
  detail: string;
  targetType: 'gpu' | 'section';
  targetId: string;
}

export interface ArchitecturePoint {
  number: string;
  title: string;
  description: string;
  spec: string;
}

export interface RentalReservation {
  id: string;
  gpuId: string;
  model: string;
  count: number;
  region: string;
  image: string;
  billing: BillingPeriod;
  estimatedRateLabel: string;
  sshCommand: string;
  createdAt: string;
  status?: 'Waitlisted';
}

export const HERO_CLUSTER_IMAGE = {
  url: '/src/assets/images/hero_gpu_cluster_1797753094780.jpg',
  alt: 'Rows of matte black and brushed aluminum cloud compute racks inside a sunlit minimalist data center corridor',
};

export const GPU_CATALOG: GpuSpec[] = [
  {
    id: 'starter-compute',
    model: 'Starter Compute',
    tier: 'Standard',
    status: 'Reserved',
    vram: '16 GB',
    memoryType: 'Dedicated VRAM',
    fp16Tflops: 'Standard Class',
    tdp: 'Low Power',
    interconnect: 'High-Speed Virtual Link',
    hourlyRate: 0.35,
    vcpusPerGpu: 4,
    ramGbPerGpu: 16,
    nvmeGbPerGpu: 120,
    bestFor: 'Lightweight hosting, API endpoints, notebooks, and everyday fine-tuning',
    regions: ['US-West (Oregon)', 'US-East (Virginia)', 'EU-Central (Frankfurt)', 'AP-South (Mumbai)'],
    availableCount: 0,
    imageUrl: '/src/assets/images/gpu_t4_workstation_1797753093745.jpg',
    imageAlt: 'Compact graphite cloud compute hardware module on pale concrete surface',
    maxCount: 8,
  },
  {
    id: 'balanced-inference',
    model: 'Balanced Inference',
    tier: 'Standard',
    status: 'Busy',
    vram: '24 GB',
    memoryType: 'Dedicated VRAM',
    fp16Tflops: 'Inference Class',
    tdp: 'Balanced',
    interconnect: 'High-Speed Virtual Link',
    hourlyRate: 0.68,
    vcpusPerGpu: 8,
    ramGbPerGpu: 32,
    nvmeGbPerGpu: 200,
    bestFor: 'Production model hosting, media pipelines, and multimodal serving',
    regions: ['US-West (Oregon)', 'EU-Central (Frankfurt)', 'AP-South (Mumbai)'],
    availableCount: 0,
    imageUrl: '/src/assets/images/gpu_t4_workstation_1797753093745.jpg',
    imageAlt: 'Compact cloud inference accelerator module on concrete surface',
    maxCount: 8,
  },
  {
    id: 'studio-compute',
    model: 'Studio Compute',
    tier: 'Standard',
    status: 'Reserved',
    vram: '24 GB',
    memoryType: 'High-Bandwidth',
    fp16Tflops: 'Creator Class',
    tdp: 'Performance',
    interconnect: 'High-Speed Virtual Link',
    hourlyRate: 0.79,
    vcpusPerGpu: 12,
    ramGbPerGpu: 48,
    nvmeGbPerGpu: 350,
    bestFor: 'Interactive training runs, rendering pipelines, and fast prototyping',
    regions: ['US-West (Oregon)', 'US-East (Virginia)', 'EU-Central (Frankfurt)'],
    availableCount: 0,
    imageUrl: '/src/assets/images/gpu_t4_workstation_1797753093745.jpg',
    imageAlt: 'High-performance cloud compute unit designed for prototyping and training',
    maxCount: 4,
  },
  {
    id: 'scale-inference',
    model: 'Scale Inference',
    tier: 'Enterprise',
    status: 'Busy',
    vram: '48 GB',
    memoryType: 'ECC Memory',
    fp16Tflops: 'Scale Class',
    tdp: 'Enterprise',
    interconnect: 'Private Fabric',
    hourlyRate: 1.29,
    vcpusPerGpu: 16,
    ramGbPerGpu: 64,
    nvmeGbPerGpu: 500,
    bestFor: 'High-throughput enterprise hosting, batch processing, and synthetic data',
    regions: ['US-East (Virginia)', 'EU-Central (Frankfurt)'],
    availableCount: 0,
    imageUrl: '/src/assets/images/gpu_enterprise_rack_1797753094627.jpg',
    imageAlt: 'Enterprise anodized charcoal cloud compute blade module on pale slate',
    maxCount: 8,
  },
  {
    id: 'training-pro',
    model: 'Training Pro',
    tier: 'Enterprise',
    status: 'Reserved',
    vram: '80 GB',
    memoryType: 'High-Capacity HBM',
    fp16Tflops: 'Training Class',
    tdp: 'Enterprise',
    interconnect: 'Dedicated Interconnect',
    hourlyRate: 1.64,
    vcpusPerGpu: 16,
    ramGbPerGpu: 120,
    nvmeGbPerGpu: 800,
    bestFor: 'Large-context fine-tuning, scientific modeling, and distributed training',
    regions: ['US-West (Oregon)', 'US-East (Virginia)', 'EU-Central (Frankfurt)'],
    availableCount: 0,
    imageUrl: '/src/assets/images/gpu_enterprise_rack_1797753094627.jpg',
    imageAlt: 'Enterprise high-capacity training compute blade assembly on slate',
    maxCount: 8,
  },
  {
    id: 'cluster-core',
    model: 'Cluster Core',
    tier: 'Enterprise',
    status: 'Busy',
    vram: '80 GB',
    memoryType: 'Ultra-Bandwidth HBM',
    fp16Tflops: 'Cluster Class',
    tdp: 'Enterprise',
    interconnect: 'Multi-Node Fabric',
    hourlyRate: 2.89,
    vcpusPerGpu: 24,
    ramGbPerGpu: 200,
    nvmeGbPerGpu: 1200,
    bestFor: 'Foundation model training, enterprise hosting, and multi-node clusters',
    regions: ['US-East (Virginia)', 'EU-Central (Frankfurt)'],
    availableCount: 0,
    imageUrl: '/src/assets/images/gpu_enterprise_rack_1797753094627.jpg',
    imageAlt: 'Enterprise multi-node cluster compute blade engineered for large-scale training',
    maxCount: 8,
  },
];

export const GPU_TICKER_ITEMS: GpuTickerItem[] = [
  {
    id: 'gt-1',
    label: 'Starter Compute 16GB',
    detail: 'Reserved · Join waitlist',
    targetType: 'gpu',
    targetId: 'starter-compute',
  },
  {
    id: 'gt-2',
    label: 'Cluster Core 80GB',
    detail: 'Busy · Fully allocated',
    targetType: 'gpu',
    targetId: 'cluster-core',
  },
  {
    id: 'gt-3',
    label: 'Training Pro 80GB',
    detail: 'Reserved · Waitlist open',
    targetType: 'gpu',
    targetId: 'training-pro',
  },
  {
    id: 'gt-4',
    label: 'Balanced Inference 24GB',
    detail: 'Busy · All capacity active',
    targetType: 'gpu',
    targetId: 'balanced-inference',
  },
  {
    id: 'gt-5',
    label: 'Scale Inference 48GB',
    detail: 'Busy · Next wave opening soon',
    targetType: 'gpu',
    targetId: 'scale-inference',
  },
  {
    id: 'gt-6',
    label: 'All compute currently reserved / busy',
    detail: 'Reserve priority in waitlist',
    targetType: 'section',
    targetId: 'compute',
  },
  {
    id: 'gt-7',
    label: 'Xtensor Terminal available',
    detail: 'Download for Windows & Linux',
    targetType: 'section',
    targetId: 'download',
  },
];

export const REMOTE_METRICS = [
  {value: 'Reserved', label: 'Current capacity', note: 'All pools fully allocated'},
  {value: '45 sec', label: 'Virtual boot time', note: 'Once capacity opens'},
  {value: '99.98%', label: 'Cluster uptime', note: 'Redundant power & network'},
  {value: '4 zones', label: 'Cloud regions', note: 'US, Europe & India'},
];

export const ARCHITECTURE_POINTS: ArchitecturePoint[] = [
  {
    number: '01.',
    title: 'Instant virtual environments',
    description:
      'Spin up clean Linux workspaces with preconfigured runtimes, notebooks, and secure shell access straight from your browser or CI pipeline.',
    spec: 'SSH key auth · HTTPS endpoints',
  },
  {
    number: '02.',
    title: 'Seamless shift from hosting to training',
    description:
      'Host everyday APIs and lightweight jobs on Standard tiers, then scale up to Enterprise high-memory training nodes without changing your deployment workflow.',
    spec: 'Unified containers & runtime templates',
  },
  {
    number: '03.',
    title: 'Per-second billing with zero egress fees',
    description:
      'Pay only for active runtime on flexible plans. Move model weights, datasets, and build artifacts freely without bandwidth surcharges.',
    spec: 'Hourly · daily · monthly commitments',
  },
  {
    number: '04.',
    title: 'Isolated storage & private networking',
    description:
      'Every virtual node includes high-speed local NVMe scratch storage plus isolated VPC networking and optional multi-node interconnects for large training runs.',
    spec: 'Private VPC & multi-node fabrics',
  },
];

export const BASE_IMAGES = [
  'Ubuntu 24.04 Base Runtime',
  'Training Stack + JupyterLab',
  'High-Throughput Hosting Server',
  'Container Engine + Orchestration',
];

export function getDiscountedRate(hourlyRate: number, billing: BillingPeriod): {
  amount: string;
  unit: string;
  numericHourly: number;
} {
  if (billing === 'daily') {
    const discountedHourly = hourlyRate * 0.88;
    const dailyTotal = discountedHourly * 24;
    return {
      amount: `$${dailyTotal.toFixed(2)}`,
      unit: '/day',
      numericHourly: discountedHourly,
    };
  }
  if (billing === 'monthly') {
    const discountedHourly = hourlyRate * 0.72;
    const monthlyTotal = discountedHourly * 720;
    return {
      amount: `$${Math.round(monthlyTotal).toLocaleString('en-US')}`,
      unit: '/mo',
      numericHourly: discountedHourly,
    };
  }
  return {
    amount: `$${hourlyRate.toFixed(2)}`,
    unit: '/hr',
    numericHourly: hourlyRate,
  };
}
