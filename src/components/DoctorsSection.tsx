import { useState } from 'react';
import { Calendar, GraduationCap, Languages, X, Check } from 'lucide-react';
import { DOCTORS, Doctor } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface DoctorsSectionProps {
  onBookWithDoctor: (doctorId: string) => void;
}

export function DoctorsSection({ onBookWithDoctor }: DoctorsSectionProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <section
      id="doctors"
      className="py-16 lg:py-24 bg-[#F5F9FF] border-y border-[#E1EBF8]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-sm font-semibold text-[#2373F4] mb-2">
            Our Clinical Team
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1D36] text-balance">
            Meet the specialists caring for your smile
          </h2>
          <p className="mt-3 text-base text-[#465873] leading-relaxed">
            Our dentists collaborate across disciplines on complex cases, so you
            never get bounced between outside offices for implants or
            orthodontics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCE6F5] bg-white overflow-hidden transition-colors duration-200 hover:border-[#578EF5]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(doctor)}
                  className="block w-full aspect-[3/4] overflow-hidden bg-[#ECF3FC] cursor-pointer text-left"
                  aria-label={`View biography for ${doctor.name}`}
                >
                  <SafeImage
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.credentials} — ${doctor.role}`}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackLabel={doctor.name}
                  />
                </button>

                <div className="p-5">
                  <p className="text-xs font-medium text-[#2373F4]">
                    {doctor.experienceYears} years experience ·{' '}
                    {doctor.languages.join(', ')}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F1D36]">
                    {doctor.name}, {doctor.credentials}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#465873]">{doctor.role}</p>
                  <p className="mt-3 text-xs text-[#64758F] leading-snug">
                    Next opening:{' '}
                    <span className="font-semibold text-[#0F1D36]">
                      {doctor.nextAvailable}
                    </span>
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#EDF3FC] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(doctor)}
                  className="text-sm font-medium text-[#465873] hover:text-[#2373F4] transition-colors cursor-pointer py-1"
                >
                  View profile
                </button>
                <button
                  type="button"
                  onClick={() => onBookWithDoctor(doctor.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECF3FC] px-3 py-2 text-xs font-semibold text-[#2373F4] hover:bg-[#2373F4] hover:text-white transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Book</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D36]/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doctor-modal-title"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-[#DCE6F5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 bg-[#ECF3FC] min-h-[260px] overflow-hidden rounded-t-2xl sm:rounded-l-2xl sm:rounded-tr-none">
                <SafeImage
                  src={selectedDoctor.image}
                  alt={selectedDoctor.name}
                  className="h-full w-full object-cover object-top"
                  fallbackLabel={selectedDoctor.name}
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#2373F4]">
                        {selectedDoctor.specialty} Specialist
                      </p>
                      <h3
                        id="doctor-modal-title"
                        className="mt-1 font-display text-2xl font-bold text-[#0F1D36]"
                      >
                        {selectedDoctor.name}, {selectedDoctor.credentials}
                      </h3>
                      <p className="text-sm text-[#465873]">
                        {selectedDoctor.role}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedDoctor(null)}
                      aria-label="Close doctor profile"
                      className="rounded-lg p-2 text-[#465873] hover:bg-[#ECF3FC] hover:text-[#0F1D36] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="mt-4 text-sm text-[#465873] leading-relaxed">
                    {selectedDoctor.bio}
                  </p>

                  <div className="mt-5 space-y-2.5 text-sm text-[#0F1D36]">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="w-4 h-4 text-[#2373F4] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{selectedDoctor.education}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Languages
                        className="w-4 h-4 text-[#2373F4] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Speaks {selectedDoctor.languages.join(', ')}</span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h4 className="font-display text-xs font-bold text-[#0F1D36]">
                      Clinical focus
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#465873]">
                      {selectedDoctor.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#2373F4] mt-0.5 shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E7EEF8] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#465873]">
                    Next available:{' '}
                    <span className="font-semibold text-[#0F1D36] block">
                      {selectedDoctor.nextAvailable}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const docId = selectedDoctor.id;
                      setSelectedDoctor(null);
                      onBookWithDoctor(docId);
                    }}
                    className="rounded-lg bg-[#2373F4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Book with Dr. {selectedDoctor.name.split(' ').slice(-1)[0]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
