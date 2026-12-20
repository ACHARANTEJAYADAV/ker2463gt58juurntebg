import {FormEvent} from 'react';
import {AlertCircle, CheckCircle2} from 'lucide-react';

interface ContactPageProps {
  fullName: string;
  onFullNameChange: (v: string) => void;
  workEmail: string;
  onWorkEmailChange: (v: string) => void;
  tierInterest: string;
  onTierInterestChange: (v: string) => void;
  notes: string;
  onNotesChange: (v: string) => void;
  formError: string | null;
  submittedAt: string | null;
  onSubmit: (e: FormEvent) => void;
  onResetSubmitted: () => void;
}

export function ContactPage({
  fullName,
  onFullNameChange,
  workEmail,
  onWorkEmailChange,
  tierInterest,
  onTierInterestChange,
  notes,
  onNotesChange,
  formError,
  submittedAt,
  onSubmit,
  onResetSubmitted,
}: ContactPageProps) {
  return (
    <div className="bg-[#f8f9fb] py-8 sm:py-12 lg:py-20 min-h-[70vh]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#525969]">Contact</p>
            <h1 className="mt-1.5 sm:mt-2 text-[1.75rem] sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.12] text-[#0a0e1a] [text-wrap:balance]">
              Reserve dedicated virtual pools for hosting or training.
            </h1>
            <p className="mt-3 text-[14px] sm:text-sm text-[#525969] leading-relaxed max-w-md">
              Need reserved multi-node capacity, private peering, or annual invoicing? Send your
              workload requirements and a cloud engineer will respond within one business day.
            </p>

            <div className="mt-6 sm:mt-8 space-y-2 text-[13px] sm:text-sm text-[#525969]">
              <p>
                <span className="font-medium text-[#0a0e1a]">Compute desk:</span>{' '}
                capacity@xtensor.de
              </p>
              <p>
                <span className="font-medium text-[#0a0e1a]">Regions:</span> Oregon · Virginia ·
                Frankfurt · Mumbai
              </p>
              <p>
                <span className="font-medium text-[#0a0e1a]">Response SLA:</span> Within 1 business
                day
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedAt ? (
              <div className="bg-white border border-[#d9dde6] rounded-lg p-5 sm:p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#154c33] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-[#0a0e1a]">
                      Capacity request received
                    </h2>
                    <p className="mt-1.5 text-sm text-[#525969] leading-relaxed">
                      Logged on {submittedAt} for {tierInterest}. An engineer will reply with
                      reserved pricing and zone availability within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={onResetSubmitted}
                      className="mt-5 w-full sm:w-auto min-h-[42px] sm:min-h-0 sm:h-9 px-4 text-xs font-medium text-[#0a0e1a] bg-[#f8f9fb] hover:bg-[#eef0f4] border border-[#d9dde6] rounded-md transition-colors cursor-pointer"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="bg-white border border-[#d9dde6] rounded-lg p-5 sm:p-8 space-y-4 sm:space-y-5"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-medium text-[#0a0e1a] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => onFullNameChange(e.target.value)}
                      placeholder="Arjun Rao"
                      className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm bg-[#f8f9fb] border border-[#d9dde6] rounded-md text-[#0a0e1a] placeholder:text-[#8a92a2] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-medium text-[#0a0e1a] mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={workEmail}
                      onChange={(e) => onWorkEmailChange(e.target.value)}
                      placeholder="arjun@company.com"
                      className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm bg-[#f8f9fb] border border-[#d9dde6] rounded-md text-[#0a0e1a] placeholder:text-[#8a92a2] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-tier"
                    className="block text-xs font-medium text-[#0a0e1a] mb-1.5"
                  >
                    Compute tier needed
                  </label>
                  <select
                    id="quote-tier"
                    value={tierInterest}
                    onChange={(e) => onTierInterestChange(e.target.value)}
                    className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm bg-[#f8f9fb] border border-[#d9dde6] rounded-md text-[#0a0e1a] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf]"
                  >
                    <option>Starter Compute — Model Hosting</option>
                    <option>Balanced Inference — Low-Latency Serving</option>
                    <option>Scale Inference — Production Throughput</option>
                    <option>Training Pro — Dedicated Fine-Tuning</option>
                    <option>Cluster Core — Multi-Node Training</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-medium text-[#0a0e1a] mb-1.5"
                  >
                    Capacity, region &amp; duration
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => onNotesChange(e.target.value)}
                    placeholder="Example: 16 virtual hosting nodes in AP-South (Mumbai) for 6 months, or an enterprise training cluster in US-East."
                    className="w-full px-3 py-2.5 text-base sm:text-sm bg-[#f8f9fb] border border-[#d9dde6] rounded-md text-[#0a0e1a] placeholder:text-[#8a92a2] focus:outline-none focus:border-[#163bbf] focus:ring-1 focus:ring-[#163bbf] resize-y"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 text-xs text-[#a1261a] bg-[#fcecea] border border-[#f2c8c3] rounded-md px-3 py-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-1">
                  <span className="text-xs text-[#525969] text-center sm:text-left">
                    Replies within 1 business day.
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto h-11 sm:h-10 px-5 text-sm font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] focus-visible:outline-offset-2"
                  >
                    Request quote
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
