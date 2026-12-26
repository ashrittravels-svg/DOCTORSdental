import { useState } from 'react';
import { ArrowUpRight, Clock, X, Check } from 'lucide-react';
import {
  DENTAL_SERVICES,
  DOCTORS,
  DentalService,
  ServiceCategory,
} from '../data/clinicData';
import { SafeImage } from './SafeImage';

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Preventive',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
];

interface ServicesSectionProps {
  onSelectServiceToBook: (serviceId: string, doctorId?: string) => void;
}

export function ServicesSection({ onSelectServiceToBook }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);

  const filteredServices =
    activeCategory === 'All'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((s) => s.category === activeCategory);

  const featuredService =
    activeCategory === 'All'
      ? filteredServices.find((s) => s.featured)
      : undefined;

  const gridServices = featuredService
    ? filteredServices.filter((s) => s.id !== featuredService.id)
    : filteredServices;

  const getDoctorName = (doctorId: string) => {
    const doc = DOCTORS.find((d) => d.id === doctorId);
    return doc ? `${doc.name}, ${doc.credentials}` : 'Care Team';
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2373F4] mb-2">
              Dental Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1D36] text-balance">
              Comprehensive treatments under one roof
            </h2>
            <p className="mt-3 text-base text-[#465873] leading-relaxed">
              Every procedure uses digital diagnostics, conservative enamel
              preservation, and clear written pricing before you sit back in the
              chair.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter dental services by category"
            className="flex items-center gap-1 p-1 bg-[#ECF3FC] rounded-xl overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 min-h-[38px] cursor-pointer ${
                    isActive
                      ? 'bg-[#2373F4] text-white'
                      : 'text-[#465873] hover:text-[#0F1D36] hover:bg-white/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {featuredService && (
          <div className="mb-8 grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#DCE6F5] bg-[#F5F9FF] overflow-hidden items-stretch">
            <div className="lg:col-span-5 min-h-[240px] lg:min-h-[320px] bg-[#ECF3FC]">
              <SafeImage
                src={featuredService.image || ''}
                alt={featuredService.name}
                className="h-full w-full object-cover"
                fallbackLabel={featuredService.name}
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#465873]">
                  <span className="font-mono text-[#2373F4]">
                    {featuredService.number}.
                  </span>
                  <span>{featuredService.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredService.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredService.insuranceCovered}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1D36] text-balance">
                  {featuredService.name}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#465873] leading-relaxed max-w-2xl">
                  {featuredService.fullDesc}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#0F1D36]">
                  {featuredService.included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#2373F4] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#DCE6F5] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#465873] block">
                    Self-pay fee
                  </span>
                  <span className="font-display text-2xl font-bold text-[#0F1D36] tabular-nums">
                    {featuredService.priceDisplay}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService(featuredService)}
                    className="px-4 py-2.5 text-sm font-semibold text-[#0F1D36] border border-[#C6D6EE] bg-white rounded-lg hover:border-[#2373F4] hover:text-[#2373F4] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Treatment Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceToBook(
                        featuredService.id,
                        featuredService.recommendedDoctorId
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#2373F4] rounded-lg hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[42px]"
                  >
                    <span>Book Exam</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCE6F5] bg-white p-6 transition-colors duration-200 hover:border-[#578EF5]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#465873]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono font-medium text-[#2373F4]">
                      {service.number}.
                    </span>
                    <span className="truncate">{service.category}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#578EF5]" aria-hidden="true" />
                    {service.duration}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-[#0F1D36] leading-snug group-hover:text-[#2373F4] transition-colors">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm text-[#465873] leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EDF3FC]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-lg font-bold text-[#0F1D36] tabular-nums">
                    From {service.priceDisplay}
                  </span>
                  <span className="text-xs text-[#465873] truncate">
                    {service.insuranceCovered}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-sm font-medium text-[#465873] hover:text-[#2373F4] transition-colors cursor-pointer py-1"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceToBook(
                        service.id,
                        service.recommendedDoctorId
                      )
                    }
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#2373F4] hover:text-[#185ED1] transition-colors cursor-pointer py-1 whitespace-nowrap"
                  >
                    <span>Book treatment</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D36]/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-[#DCE6F5] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#2373F4]">
                  {selectedService.category} · {selectedService.duration} ·{' '}
                  {selectedService.insuranceCovered}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[#0F1D36]"
                >
                  {selectedService.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-[#465873] hover:bg-[#ECF3FC] hover:text-[#0F1D36] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#465873] leading-relaxed">
              {selectedService.fullDesc}
            </p>

            <div className="mt-6">
              <h4 className="font-display text-sm font-bold text-[#0F1D36]">
                What’s included
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#465873]">
                {selectedService.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#2373F4] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#F5F9FF] border border-[#DCE6F5] p-4 text-sm">
              <div>
                <p className="font-semibold text-[#0F1D36]">Before your visit</p>
                <p className="mt-1 text-[#465873] leading-snug">
                  {selectedService.preparation}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#0F1D36]">Recovery</p>
                <p className="mt-1 text-[#465873] leading-snug">
                  {selectedService.recovery}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E7EEF8] flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm">
                <span className="text-[#465873]">Lead specialist: </span>
                <span className="font-semibold text-[#0F1D36]">
                  {getDoctorName(selectedService.recommendedDoctorId)}
                </span>
                <p className="mt-0.5 font-display text-lg font-bold text-[#0F1D36] tabular-nums">
                  Starting at {selectedService.priceDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const s = selectedService;
                  setSelectedService(null);
                  onSelectServiceToBook(s.id, s.recommendedDoctorId);
                }}
                className="rounded-lg bg-[#2373F4] px-5 py-3 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[44px]"
              >
                Book This Treatment
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
