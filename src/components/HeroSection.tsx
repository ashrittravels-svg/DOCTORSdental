import { ArrowRight, Calendar, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, CLINIC_STATS } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F9FF] via-white to-white border-b border-[#E7EEF8]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#65D0F4]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 h-72 w-72 rounded-full bg-[#F2F7A0]/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#2373F4] flex flex-wrap items-center gap-x-2 gap-y-1 mb-5">
              <span>{CLINIC_INFO.cityStateZip}</span>
              <span aria-hidden="true" className="text-[#94A8C7]">
                ·
              </span>
              <span>Accepting new patients</span>
            </p>

            <h1 className="font-display font-bold tracking-tight text-[#0F1D36] text-balance leading-[1.08] text-[clamp(2.25rem,4.2vw,3.75rem)]">
              Modern dental care built around patient comfort
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#465873] max-w-xl">
              From gentle preventive cleanings to 3D-guided implants and clear
              aligners, our four board-certified specialists deliver unhurried
              clinical care with upfront flat-rate pricing.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2373F4] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#185ED1] min-h-[48px] whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#0F1D36] transition-colors duration-150 hover:text-[#2373F4] min-h-[48px] whitespace-nowrap"
              >
                <span>View Treatment Prices</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-9 pt-6 border-t border-[#E1EBF8] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-sm text-[#465873]">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#2373F4] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="font-medium text-[#0F1D36] hover:text-[#2373F4] tabular-nums"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2373F4] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#DCE6F5] bg-[#ECF3FC] min-h-[300px] lg:min-h-[460px]">
              <SafeImage
                src={CLINIC_INFO.heroImage}
                alt="Sunlit modern dental consultation suite at Clearview Dental"
                className="h-full w-full object-cover"
                fallbackLabel="Clearview Dental Suite"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1D36]/75 via-[#0F1D36]/30 to-transparent p-6 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-medium text-[#F2F7A0]">
                      Digital 3D Suite
                    </p>
                    <p className="mt-1 font-display text-base sm:text-lg font-semibold leading-snug">
                      Low-dose imaging and quiet, sunlit treatment rooms
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 rounded-2xl bg-[#F5F9FF] border border-[#DCE6F5] px-6 py-6 sm:px-8 sm:py-7">
          {CLINIC_STATS.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1D36] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#465873] leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
