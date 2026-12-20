import {useState} from 'react';
import {Download, Lock, ShieldAlert, Terminal, Monitor, Laptop} from 'lucide-react';
import type {AuthUser} from '../components/TopBar';

interface DownloadPageProps {
  user: AuthUser | null;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onRequestAccess: () => void;
}

interface DownloadAsset {
  id: string;
  label: string;
  detail: string;
  filename: string;
  content: string;
}

const WINDOWS_ASSETS: DownloadAsset[] = [
  {
    id: 'win-x64',
    label: 'Windows Installer (x64)',
    detail: 'Windows 10 / 11 · 64-bit',
    filename: 'xtensor-terminal-win-x64-guide.txt',
    content: [
      'Xtensor Terminal — Windows x64 Desktop Installer Guide',
      '------------------------------------------------------',
      'Authorized download package preview for privileged accounts.',
      'Launch the desktop installer and sign in with your Xtensor account.',
    ].join('\n'),
  },
  {
    id: 'win-arm64',
    label: 'Windows Installer (ARM64)',
    detail: 'Windows 11 ARM · x64 emulation not required',
    filename: 'xtensor-terminal-win-arm64-guide.txt',
    content: [
      'Xtensor Terminal — Windows ARM64 Desktop Installer Guide',
      '--------------------------------------------------------',
      'Authorized download package preview for privileged accounts.',
      'Launch the desktop installer and sign in with your Xtensor account.',
    ].join('\n'),
  },
];

const LINUX_ASSETS: DownloadAsset[] = [
  {
    id: 'linux-deb',
    label: 'Debian / Ubuntu (.deb)',
    detail: 'Ubuntu 22.04+ · Debian 12+ · x86_64',
    filename: 'xtensor-terminal-linux-deb-guide.txt',
    content: [
      'Xtensor Terminal — Linux (.deb) Desktop Package Guide',
      '-----------------------------------------------------',
      'Authorized download package preview for privileged accounts.',
      'Open the .deb package with your desktop software installer and sign in.',
    ].join('\n'),
  },
  {
    id: 'linux-rpm',
    label: 'Fedora / RHEL (.rpm)',
    detail: 'Fedora 39+ · RHEL 9+ · x86_64',
    filename: 'xtensor-terminal-linux-rpm-guide.txt',
    content: [
      'Xtensor Terminal — Linux (.rpm) Desktop Package Guide',
      '-----------------------------------------------------',
      'Authorized download package preview for privileged accounts.',
      'Open the .rpm package with your desktop software installer and sign in.',
    ].join('\n'),
  },
  {
    id: 'linux-appimage',
    label: 'Portable AppImage',
    detail: 'Universal Linux · x86_64 & ARM64',
    filename: 'xtensor-terminal-appimage-guide.txt',
    content: [
      'Xtensor Terminal — Linux Portable AppImage Guide',
      '------------------------------------------------',
      'Authorized download package preview for privileged accounts.',
      'Mark executable in file properties and launch Xtensor Terminal.',
    ].join('\n'),
  },
];

const QUICK_STEPS = [
  {
    number: '01.',
    title: 'Verify account privilege',
    description:
      'Sign in with an Xtensor account enabled for Terminal downloads. Standard accounts can request privilege approval from the team.',
  },
  {
    number: '02.',
    title: 'Download the desktop installer',
    description:
      'Select your Windows or Linux package above and run the installer on your workstation.',
  },
  {
    number: '03.',
    title: 'Connect to virtual workspaces',
    description:
      'Open interactive sessions, forward notebook ports, stream logs, and manage active virtual hosting and training nodes from one window.',
  },
];

const SYSTEM_REQS = [
  {os: 'Windows', versions: 'Windows 10 (21H2+) or Windows 11', arch: 'x64, ARM64', disk: '180 MB'},
  {os: 'Linux', versions: 'Ubuntu 22.04+, Debian 12+, Fedora 39+', arch: 'x86_64, ARM64', disk: '165 MB'},
];

export function DownloadPage({user, onOpenAuth, onRequestAccess}: DownloadPageProps) {
  const [lastDownloaded, setLastDownloaded] = useState<string | null>(null);
  const [accessNotice, setAccessNotice] = useState<string | null>(null);

  const hasDownloadPrivilege = Boolean(user && user.downloadAccess === true);

  const handleDownload = (asset: DownloadAsset) => {
    setAccessNotice(null);

    if (!user) {
      setAccessNotice('Please sign in with an authorized account to download Xtensor Terminal.');
      onOpenAuth('login');
      return;
    }

    if (!user.downloadAccess) {
      setAccessNotice(
        `Your account (${user.email}) does not have download privilege enabled yet. Request access to unlock Windows and Linux installers.`
      );
      return;
    }

    const blob = new Blob([asset.content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = asset.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setLastDownloaded(asset.label);
  };

  return (
    <div className="bg-[#f8f9fb] min-h-[70vh]">
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="pb-8 sm:pb-10 border-b border-[#d9dde6]">
          <p className="text-xs font-medium text-[#525969]">Desktop App</p>
          <h1 className="mt-1.5 sm:mt-2 text-[1.75rem] sm:text-[clamp(2rem,3.6vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.12] sm:leading-[1.08] text-[#0a0e1a] [text-wrap:balance]">
            Download Xtensor Terminal
          </h1>
          <p className="mt-3 sm:mt-4 text-[14px] sm:text-base text-[#525969] leading-relaxed max-w-2xl">
            Desktop installers for Windows and Linux built for connecting to your virtual hosting
            and training environments. Downloads are restricted to signed-in accounts with approved
            access privilege.
          </p>

          {/* Access status notice */}
          {!user ? (
            <div className="mt-6 bg-white border border-[#d9dde6] rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-[#0a0e1a] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#0a0e1a]">
                    Sign in required for downloads
                  </div>
                  <p className="text-xs text-[#525969] mt-0.5">
                    Windows and Linux installers are available only to signed-in users with approved
                    download privilege.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="flex-1 sm:flex-none h-9 px-4 text-xs font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="flex-1 sm:flex-none h-9 px-4 text-xs font-medium text-[#0a0e1a] bg-[#f8f9fb] hover:bg-[#eef0f4] border border-[#d9dde6] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sign up
                </button>
              </div>
            </div>
          ) : !hasDownloadPrivilege ? (
            <div className="mt-6 bg-[#fffaf0] border border-[#ecd9b4] rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-4 h-4 text-[#8a4b08] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#5c3104]">
                    Download privilege required
                  </div>
                  <p className="text-xs text-[#73400a] mt-0.5">
                    Signed in as {user.email}. Terminal downloads are locked until an administrator
                    enables download privilege on your account.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onRequestAccess}
                className="w-full sm:w-auto h-9 px-4 text-xs font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Request access
              </button>
            </div>
          ) : null}

          {accessNotice && (
            <p role="alert" className="mt-4 text-xs font-medium text-[#a1261a]">
              {accessNotice}
            </p>
          )}

          {lastDownloaded && (
            <p role="status" className="mt-4 text-xs font-medium text-[#154c33]">
              Authorized package guide downloaded for {lastDownloaded}.
            </p>
          )}
        </div>

        {/* Windows & Linux direct desktop download cards (no CLI options) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Windows */}
          <article className="bg-white border border-[#d9dde6] rounded-lg p-5 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-[#eef0f4] text-[#0a0e1a] inline-flex items-center justify-center shrink-0">
                  <Monitor className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-[#0a0e1a]">Windows</h2>
                  <p className="text-xs text-[#525969]">Windows 10 / 11 · x64 &amp; ARM64</p>
                </div>
              </div>
              {!hasDownloadPrivilege && (
                <span className="text-[11px] font-medium text-[#525969] inline-flex items-center gap-1 shrink-0">
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  Locked
                </span>
              )}
            </div>

            <div className="mt-6 space-y-3">
              {WINDOWS_ASSETS.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => handleDownload(asset)}
                  aria-disabled={!hasDownloadPrivilege}
                  className={`w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-md border text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#163bbf] ${
                    hasDownloadPrivilege
                      ? 'border-[#d9dde6] hover:border-[#163bbf] bg-[#f8f9fb] hover:bg-white cursor-pointer group'
                      : 'border-[#e4e7ee] bg-[#f4f5f8] text-[#6d7484] cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        hasDownloadPrivilege
                          ? 'text-[#0a0e1a] group-hover:text-[#163bbf] transition-colors'
                          : 'text-[#525969]'
                      }`}
                    >
                      {asset.label}
                    </div>
                    <div className="text-xs text-[#6d7484] mt-0.5">{asset.detail}</div>
                  </div>
                  {hasDownloadPrivilege ? (
                    <Download
                      className="w-4 h-4 text-[#525969] group-hover:text-[#163bbf] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock className="w-4 h-4 text-[#8a92a2] shrink-0" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </article>

          {/* Linux */}
          <article className="bg-white border border-[#d9dde6] rounded-lg p-5 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-[#eef0f4] text-[#0a0e1a] inline-flex items-center justify-center shrink-0">
                  <Laptop className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-[#0a0e1a]">Linux</h2>
                  <p className="text-xs text-[#525969]">.deb · .rpm · AppImage · x86_64 &amp; ARM64</p>
                </div>
              </div>
              {!hasDownloadPrivilege && (
                <span className="text-[11px] font-medium text-[#525969] inline-flex items-center gap-1 shrink-0">
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  Locked
                </span>
              )}
            </div>

            <div className="mt-6 space-y-3">
              {LINUX_ASSETS.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => handleDownload(asset)}
                  aria-disabled={!hasDownloadPrivilege}
                  className={`w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-md border text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#163bbf] ${
                    hasDownloadPrivilege
                      ? 'border-[#d9dde6] hover:border-[#163bbf] bg-[#f8f9fb] hover:bg-white cursor-pointer group'
                      : 'border-[#e4e7ee] bg-[#f4f5f8] text-[#6d7484] cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        hasDownloadPrivilege
                          ? 'text-[#0a0e1a] group-hover:text-[#163bbf] transition-colors'
                          : 'text-[#525969]'
                      }`}
                    >
                      {asset.label}
                    </div>
                    <div className="text-xs text-[#6d7484] mt-0.5">{asset.detail}</div>
                  </div>
                  {hasDownloadPrivilege ? (
                    <Download
                      className="w-4 h-4 text-[#525969] group-hover:text-[#163bbf] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock className="w-4 h-4 text-[#8a92a2] shrink-0" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </article>
        </div>

        {/* Workspace preview */}
        <div className="mt-10 bg-[#0a0e1a] text-[#f8f9fb] rounded-lg border border-white/10 overflow-hidden">
          <div className="h-9 px-4 border-b border-white/10 flex items-center justify-between text-xs text-[#c5ccdb]">
            <span className="inline-flex items-center gap-2 font-medium">
              <Terminal className="w-3.5 h-3.5 text-[#5b7fff]" aria-hidden="true" />
              Xtensor Terminal
            </span>
            <span className="font-mono text-[11px] text-[#8a95ad]">session preview</span>
          </div>
          <pre className="p-3.5 sm:p-5 text-[11px] sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-[#e5e9f2]">
            <code>{`> Connected account: verified workspace
> Active regions: us-west · us-east · eu-central · ap-south

ID          TIER               STATUS      REGION
node-4821   Starter Compute    reserved    us-west
node-9014   Training Pro       busy        eu-central`}</code>
          </pre>
        </div>
      </section>

      {/* Getting started + System requirements */}
      <section className="border-t border-[#d9dde6] bg-[#eef0f4]/50 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0e1a]">
                Getting started
              </h2>
              <p className="mt-3 text-sm text-[#525969] leading-relaxed max-w-sm">
                Access is enabled per account to keep virtual infrastructure workspaces secure.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#d9dde6] border-t border-b border-[#d9dde6]">
              {QUICK_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono tabular-nums text-xs text-[#525969]">
                      {step.number}
                    </span>
                    <h3 className="text-base font-semibold text-[#0a0e1a]">{step.title}</h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-[#525969] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* System Requirements */}
          <div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0a0e1a] mb-4">
              System requirements
            </h2>
            <div className="space-y-3 md:hidden">
              {SYSTEM_REQS.map((req) => (
                <div key={req.os} className="bg-white border border-[#d9dde6] rounded-lg p-4 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0a0e1a]">{req.os}</span>
                    <span className="font-mono tabular-nums font-medium text-[#0a0e1a]">{req.disk}</span>
                  </div>
                  <div className="text-[#525969]">{req.versions}</div>
                  <div className="font-mono text-[#525969]">{req.arch}</div>
                </div>
              ))}
            </div>
            <div className="hidden md:block bg-white border border-[#d9dde6] rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-[#d9dde6] bg-[#f8f9fb] text-xs font-medium text-[#525969]">
                      <th className="py-3 pl-6 pr-4 font-medium">Operating System</th>
                      <th className="py-3 px-4 font-medium">Supported Releases</th>
                      <th className="py-3 px-4 font-medium">Architecture</th>
                      <th className="py-3 pl-4 pr-6 font-medium text-right">Disk Space</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d9dde6] text-sm">
                    {SYSTEM_REQS.map((req) => (
                      <tr key={req.os}>
                        <td className="py-3.5 pl-6 pr-4 font-medium text-[#0a0e1a]">{req.os}</td>
                        <td className="py-3.5 px-4 text-[#525969]">{req.versions}</td>
                        <td className="py-3.5 px-4 text-[#525969] font-mono text-xs">{req.arch}</td>
                        <td className="py-3.5 pl-4 pr-6 text-right font-mono tabular-nums text-[#0a0e1a]">
                          {req.disk}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
