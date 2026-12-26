import { useState } from 'react';
import { Check, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CARE_PACKAGES, FEE_SCHEDULE } from '../data/clinicData';

interface PricingSectionProps {
  onSelectServiceToBook: (serviceId: string) => void;
}

export function PricingSection({ onSelectServiceToBook }: PricingSectionProps) {
  const [viewMode, setViewMode] = useState<'packages' | 'fees'>('packages');

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2373F4] mb-2">
              Treatment Prices & Packages
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1D36] text-balance">
              Transparent pricing before any treatment starts
            </h2>
            <p className="mt-3 text-base text-[#465873] leading-relaxed">
              Whether you use PPO dental insurance, an HSA/FSA card, or self-pay
              bundles, you receive an itemized written estimate ahead of time.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pricing view selector"
            className="inline-flex items-center gap-1 p-1 bg-[#ECF3FC] rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'packages'}
              onClick={() => setViewMode('packages')}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-150 min-h-[40px] cursor-pointer ${
                viewMode === 'packages'
                  ? 'bg-[#2373F4] text-white'
                  : 'text-[#465873] hover:text-[#0F1D36]'
              }`}
            >
              Care Packages
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'fees'}
              onClick={() => setViewMode('fees')}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-150 min-h-[40px] cursor-pointer ${
                viewMode === 'fees'
                  ? 'bg-[#2373F4] text-white'
                  : 'text-[#465873] hover:text-[#0F1D36]'
              }`}
            >
              Full Fee Schedule
            </button>
          </div>
        </div>

        {viewMode === 'packages' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {CARE_PACKAGES.map((pkg) => {
              const isHighlighted = Boolean(pkg.recommended);
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 border transition-colors ${
                    isHighlighted
                      ? 'border-[#2373F4] bg-[#F5F9FF] ring-1 ring-[#2373F4]/20'
                      : 'border-[#DCE6F5] bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 min-h-[24px]">
                      <p className="text-xs font-medium text-[#2373F4]">
                        {pkg.savingsText}
                      </p>
                      {isHighlighted && (
                        <span className="bg-[#F2F7A0] text-[#0F1D36] text-xs font-semibold px-2.5 py-0.5 rounded-md whitespace-nowrap">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#0F1D36]">
                      {pkg.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#465873]">{pkg.audience}</p>

                    <div className="mt-6 pb-6 border-b border-[#DCE6F5]">
                      <span className="font-display text-4xl font-bold tracking-tight text-[#0F1D36] tabular-nums">
                        ${pkg.price.toLocaleString()}
                      </span>
                      <span className="ml-2 text-sm text-[#465873]">
                        {pkg.billingLabel}
                      </span>
                    </div>

                    <p className="mt-5 text-sm text-[#465873] leading-relaxed">
                      {pkg.description}
                    </p>

                    <ul className="mt-5 space-y-3 text-sm text-[#0F1D36]">
                      {pkg.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#2373F4] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectServiceToBook(pkg.serviceId)}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-5 py-3 text-sm font-semibold transition-colors cursor-pointer min-h-[46px] ${
                      isHighlighted
                        ? 'bg-[#2373F4] text-white hover:bg-[#185ED1]'
                        : 'bg-[#ECF3FC] text-[#0F1D36] hover:bg-[#2373F4] hover:text-white'
                    }`}
                  >
                    <span>Book This Package</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#DCE6F5] bg-white">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE6F5] bg-[#F5F9FF] text-xs font-semibold text-[#465873]">
                  <th className="py-4 px-6">Procedure</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Duration</th>
                  <th className="py-4 px-4">Self-Pay Fee</th>
                  <th className="py-4 px-4">Est. w/ PPO</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3FC] text-sm">
                {FEE_SCHEDULE.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#F8FBFF] transition-colors"
                  >
                    <td className="py-4 px-6">
                      <p className="font-semibold text-[#0F1D36]">{item.name}</p>
                      <p className="text-xs text-[#64758F] mt-0.5">{item.note}</p>
                    </td>
                    <td className="py-4 px-4 text-[#465873] whitespace-nowrap">
                      {item.category}
                    </td>
                    <td className="py-4 px-4 text-[#465873] tabular-nums whitespace-nowrap">
                      {item.duration}
                    </td>
                    <td className="py-4 px-4 font-display font-bold text-[#0F1D36] tabular-nums whitespace-nowrap">
                      {item.selfPayPrice}
                    </td>
                    <td className="py-4 px-4 font-medium text-[#2373F4] tabular-nums whitespace-nowrap">
                      {item.withInsurance}
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectServiceToBook(item.serviceId)}
                        className="text-sm font-semibold text-[#2373F4] hover:text-[#185ED1] transition-colors cursor-pointer"
                      >
                        Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#ECF3FC]/75 border border-[#DCE6F5] px-5 py-4 text-sm text-[#465873]">
          <div className="flex items-start sm:items-center gap-3">
            <ShieldCheck
              className="w-5 h-5 text-[#2373F4] shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold text-[#0F1D36]">
                In-network with major PPO plans:
              </span>{' '}
              Delta Dental, Cigna, Aetna, MetLife, Guardian & UnitedHealthcare.
              HSA/FSA and 0% APR 12-month payment plans accepted.
            </p>
          </div>
          <a
            href="#booking"
            className="font-semibold text-[#2373F4] hover:text-[#185ED1] whitespace-nowrap shrink-0"
          >
            Verify benefits at booking
          </a>
        </div>
      </div>
    </section>
  );
}
