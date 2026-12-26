import { useState } from 'react';
import { Star, Calendar, Phone } from 'lucide-react';
import {
  CLINIC_INFO,
  PATIENT_REVIEWS,
  RATING_BREAKDOWN,
  PatientReview,
} from '../data/clinicData';

type ReviewFilter = 'All' | PatientReview['category'];
const REVIEW_FILTERS: ReviewFilter[] = [
  'All',
  'Cosmetic',
  'Implants',
  'Orthodontics',
  'Routine Care',
];

interface ReviewsSectionProps {
  onBookClick: () => void;
}

export function ReviewsSection({ onBookClick }: ReviewsSectionProps) {
  const [filter, setFilter] = useState<ReviewFilter>('All');

  const visibleReviews =
    filter === 'All'
      ? PATIENT_REVIEWS
      : PATIENT_REVIEWS.filter((r) => r.category === filter);

  return (
    <section
      id="reviews"
      className="py-16 lg:py-24 bg-[#F5F9FF] border-t border-[#E1EBF8]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 lg:mb-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2373F4] mb-2">
              Patient Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1D36] text-balance">
              Trusted by San Diego families and first-time visitors
            </h2>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tracking-tight text-[#0F1D36] tabular-nums">
                4.9
              </span>
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#2373F4]"
                  aria-label="4.9 out of 5 stars"
                >
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#2373F4]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-[#465873] tabular-nums">
                  Based on 1,280 verified patient surveys
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#DCE6F5] bg-white p-6 sm:p-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {RATING_BREAKDOWN.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium text-[#0F1D36]">
                      {item.label}
                    </span>
                    <span className="font-display font-bold text-[#2373F4] tabular-nums">
                      {item.score.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#ECF3FC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2373F4] to-[#65D0F4]"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter patient reviews by treatment"
          className="inline-flex items-center gap-1 p-1 bg-[#E6EFFC] rounded-xl mb-7 overflow-x-auto max-w-full"
        >
          {REVIEW_FILTERS.map((item) => {
            const isActive = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(item)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] ${
                  isActive
                    ? 'bg-[#2373F4] text-white'
                    : 'text-[#465873] hover:text-[#0F1D36] hover:bg-white/70'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE6F5] bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-0.5 text-[#2373F4]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#2373F4]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#64758F] whitespace-nowrap">
                    {review.date}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#0F1D36]">
                  “{review.headline}”
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#465873] leading-relaxed">
                  {review.quote}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EDF3FC] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-[#0F1D36]">
                    {review.patientName}
                  </span>
                  <span className="mx-1.5 text-[#94A8C7]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#465873]">{review.treatment}</span>
                </div>
                <span className="text-[#64758F]">
                  Care by {review.doctorName}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Strategic mid-page appointment CTA banner */}
        <div className="mt-14 relative overflow-hidden rounded-2xl bg-[#2373F4] px-6 py-10 sm:px-10 sm:py-12 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-[#65D0F4]/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#578EF5]/50 blur-2xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F2F7A0]">
                Same-Week Openings & Urgent Care
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                Toothache, broken crown, or overdue for a cleaning?
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
                Reserve an exact time online in under two minutes, or call our
                front desk directly for same-day urgent pain relief slots.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F2F7A0] px-6 py-3.5 text-sm font-bold text-[#0F1D36] transition-colors duration-150 hover:bg-[#E5EC75] min-h-[48px] whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Reserve Your Visit</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.emergencyPhone}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 min-h-[48px] whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{CLINIC_INFO.emergencyPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
