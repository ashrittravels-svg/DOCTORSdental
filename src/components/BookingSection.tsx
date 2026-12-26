import { useState, useEffect, useMemo } from 'react';
import {
  Check,
  Calendar,
  Clock,
  User,
  Download,
  Trash2,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  AFTERNOON_SLOTS,
  Appointment,
  CLINIC_INFO,
  DENTAL_SERVICES,
  DOCTORS,
  INSURANCE_PROVIDERS,
  MORNING_SLOTS,
} from '../data/clinicData';
import { SafeImage } from './SafeImage';

const STORAGE_KEY = 'clearview_dental_appointments_v1';

interface BookingSectionProps {
  preselectedServiceId: string | null;
  preselectedDoctorId: string | null;
  onClearPreselection: () => void;
}

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: number;
  month: string;
  fullLabel: string;
}

function getUpcomingDays(count = 14): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      const iso = cursor.toISOString().split('T')[0];
      days.push({
        iso,
        weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: cursor.getDate(),
        month: cursor.toLocaleDateString('en-US', { month: 'short' }),
        fullLabel: cursor.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function getUnavailableSlots(dateISO: string, doctorId: string): Set<string> {
  const allSlots = [...MORNING_SLOTS, ...AFTERNOON_SLOTS];
  const unavailable = new Set<string>();
  let seed = 0;
  const key = `${dateISO}-${doctorId}`;
  for (let i = 0; i < key.length; i++) {
    seed = (seed * 31 + key.charCodeAt(i)) % 997;
  }
  allSlots.forEach((slot, idx) => {
    if ((seed + idx * 7) % 5 === 0) {
      unavailable.add(slot);
    }
  });
  return unavailable;
}

function buildIcsContent(apt: Appointment): string {
  const [year, month, day] = apt.dateISO.split('-').map(Number);
  const timeMatch = apt.timeSlot.match(/^(\d+):(\d+)\s(AM|PM)$/);
  let hour = 9;
  let minute = 0;
  if (timeMatch) {
    hour = Number(timeMatch[1]);
    minute = Number(timeMatch[2]);
    if (timeMatch[3] === 'PM' && hour !== 12) hour += 12;
    if (timeMatch[3] === 'AM' && hour === 12) hour = 0;
  }

  const pad = (n: number) => String(n).padStart(2, '0');
  const startStr = `${year}${pad(month)}${pad(day)}T${pad(hour)}${pad(minute)}00`;
  const endHour = hour + 1;
  const endStr = `${year}${pad(month)}${pad(day)}T${pad(endHour)}${pad(minute)}00`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Clearview Dental//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${apt.id}@clearviewdental.example`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${apt.serviceName} — Clearview Dental`,
    `DESCRIPTION:Reference ${apt.reference} with ${apt.doctorName}. Patient: ${apt.patientName}.`,
    `LOCATION:${CLINIC_INFO.address}, ${CLINIC_INFO.cityStateZip}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

function downloadIcs(apt: Appointment) {
  const blob = new Blob([buildIcsContent(apt)], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `clearview-dental-${apt.reference}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const STEP_LABELS = ['Service', 'Specialist', 'Date & Time', 'Patient Info'];

export function BookingSection({
  preselectedServiceId,
  preselectedDoctorId,
  onClearPreselection,
}: BookingSectionProps) {
  const upcomingDays = useMemo(() => getUpcomingDays(12), []);

  const [panelTab, setPanelTab] = useState<'new' | 'manage'>('new');
  const [step, setStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    DENTAL_SERVICES[0].id
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('any');
  const [selectedDateISO, setSelectedDateISO] = useState<string>(
    upcomingDays[0]?.iso || ''
  );
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientType, setPatientType] = useState<'new' | 'returning'>('new');
  const [insurance, setInsurance] = useState(INSURANCE_PROVIDERS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedAppointment, setConfirmedAppointment] =
    useState<Appointment | null>(null);

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as Appointment[];
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage write errors
    }
  }, [appointments]);

  useEffect(() => {
    if (!preselectedServiceId && !preselectedDoctorId) return;

    setPanelTab('new');
    setConfirmedAppointment(null);

    if (preselectedServiceId) {
      setSelectedServiceId(preselectedServiceId);
      if (preselectedDoctorId) {
        setSelectedDoctorId(preselectedDoctorId);
        setStep(3);
      } else {
        setStep(2);
      }
    } else if (preselectedDoctorId) {
      setSelectedDoctorId(preselectedDoctorId);
      setStep(1);
    }

    setSelectedTime('');
    onClearPreselection();
  }, [preselectedServiceId, preselectedDoctorId, onClearPreselection]);

  const selectedService =
    DENTAL_SERVICES.find((s) => s.id === selectedServiceId) || DENTAL_SERVICES[0];
  const selectedDoctor =
    selectedDoctorId === 'any'
      ? null
      : DOCTORS.find((d) => d.id === selectedDoctorId) || null;
  const selectedDay =
    upcomingDays.find((d) => d.iso === selectedDateISO) || upcomingDays[0];

  const unavailableSlots = useMemo(
    () => getUnavailableSlots(selectedDateISO, selectedDoctorId),
    [selectedDateISO, selectedDoctorId]
  );

  // Also block any slot already booked by this user in localStorage for the same date
  const userBookedSlots = useMemo(() => {
    const set = new Set<string>();
    appointments.forEach((apt) => {
      if (apt.status === 'Confirmed' && apt.dateISO === selectedDateISO) {
        set.add(apt.timeSlot);
      }
    });
    return set;
  }, [appointments, selectedDateISO]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (patientName.trim().length < 2) {
      nextErrors.patientName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail.trim())) {
      nextErrors.patientEmail = 'Please enter a valid email address.';
    }
    const digits = patientPhone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.patientPhone = 'Please enter a valid phone number.';
    }
    if (!selectedTime) {
      nextErrors.time = 'Please choose an appointment time slot.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const assignedDoctor =
      selectedDoctor ||
      DOCTORS.find((d) => d.id === selectedService.recommendedDoctorId) ||
      DOCTORS[0];

    const reference = `CV-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAppointment: Appointment = {
      id: `${Date.now()}`,
      reference,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      priceDisplay: selectedService.priceDisplay,
      duration: selectedService.duration,
      doctorId: assignedDoctor.id,
      doctorName: `${assignedDoctor.name}, ${assignedDoctor.credentials}`,
      dateISO: selectedDay.iso,
      dateLabel: selectedDay.fullLabel,
      timeSlot: selectedTime,
      patientName: patientName.trim(),
      patientEmail: patientEmail.trim(),
      patientPhone: patientPhone.trim(),
      patientType,
      insurance,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    setConfirmedAppointment(newAppointment);
    setNotes('');
    setErrors({});
  };

  const resetBookingFlow = () => {
    setConfirmedAppointment(null);
    setSelectedTime('');
    setStep(1);
    setPanelTab('new');
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: 'Cancelled' } : apt))
    );
  };

  const deleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((apt) => apt.id !== id));
  };

  const activeCount = appointments.filter((a) => a.status === 'Confirmed').length;

  return (
    <section id="booking" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2373F4] mb-2">
              Online Booking System
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1D36] text-balance">
              Schedule your appointment in four quick steps
            </h2>
            <p className="mt-3 text-base text-[#465873] leading-relaxed">
              Pick a treatment, specialist, and live time slot with instant
              confirmation. No phone hold or deposit required.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Booking panel view"
            className="inline-flex items-center gap-1 p-1 bg-[#ECF3FC] rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'new'}
              onClick={() => setPanelTab('new')}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors min-h-[40px] cursor-pointer ${
                panelTab === 'new'
                  ? 'bg-[#2373F4] text-white'
                  : 'text-[#465873] hover:text-[#0F1D36]'
              }`}
            >
              Book Appointment
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'manage'}
              onClick={() => setPanelTab('manage')}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors min-h-[40px] cursor-pointer tabular-nums ${
                panelTab === 'manage'
                  ? 'bg-[#2373F4] text-white'
                  : 'text-[#465873] hover:text-[#0F1D36]'
              }`}
            >
              My Appointments{activeCount > 0 ? ` (${activeCount})` : ''}
            </button>
          </div>
        </div>

        {panelTab === 'manage' ? (
          <div className="rounded-2xl border border-[#DCE6F5] bg-[#F5F9FF] p-6 sm:p-8">
            {appointments.length === 0 ? (
              <div className="text-center py-12">
                <Calendar
                  className="w-10 h-10 text-[#578EF5] mx-auto mb-3"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-[#0F1D36]">
                  No saved appointments yet
                </h3>
                <p className="mt-1.5 text-sm text-[#465873] max-w-md mx-auto">
                  When you complete an online booking, your confirmation details,
                  calendar download, and cancel options will appear here.
                </p>
                <button
                  type="button"
                  onClick={() => setPanelTab('new')}
                  className="mt-5 rounded-lg bg-[#2373F4] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[42px]"
                >
                  Start a Booking
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="rounded-xl border border-[#DCE6F5] bg-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-medium text-[#2373F4]">
                          {apt.reference}
                        </span>
                        <span aria-hidden="true" className="text-[#94A8C7]">
                          ·
                        </span>
                        <span
                          className={`font-semibold ${
                            apt.status === 'Confirmed'
                              ? 'text-[#0F1D36]'
                              : 'text-[#64758F] line-through'
                          }`}
                        >
                          {apt.status}
                        </span>
                        <span aria-hidden="true" className="text-[#94A8C7]">
                          ·
                        </span>
                        <span className="text-[#465873]">{apt.insurance}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#0F1D36]">
                        {apt.serviceName}
                      </h3>

                      <p className="text-sm text-[#465873]">
                        {apt.doctorName} · {apt.dateLabel} at{' '}
                        <span className="font-semibold text-[#0F1D36] tabular-nums">
                          {apt.timeSlot}
                        </span>
                      </p>

                      <p className="text-xs text-[#64758F]">
                        Patient: {apt.patientName} ({apt.patientEmail})
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {apt.status === 'Confirmed' && (
                        <>
                          <button
                            type="button"
                            onClick={() => downloadIcs(apt)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6D6EE] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#2373F4] hover:text-[#2373F4] transition-colors cursor-pointer min-h-[38px]"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Add to Calendar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => cancelAppointment(apt.id)}
                            className="rounded-lg border border-[#E7EEF8] px-3.5 py-2 text-xs font-semibold text-[#465873] hover:border-rose-300 hover:text-rose-700 transition-colors cursor-pointer min-h-[38px]"
                          >
                            Cancel Visit
                          </button>
                        </>
                      )}
                      {apt.status === 'Cancelled' && (
                        <button
                          type="button"
                          onClick={() => deleteAppointment(apt.id)}
                          aria-label="Remove cancelled appointment"
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-[#64758F] hover:text-rose-700 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : confirmedAppointment ? (
          <div className="rounded-2xl border border-[#2373F4] bg-[#F5F9FF] p-6 sm:p-10">
            <div className="max-w-2xl mx-auto text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F7A0] text-[#0F1D36]">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>

              <p className="mt-4 font-mono text-xs font-medium text-[#2373F4]">
                Confirmation #{confirmedAppointment.reference}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F1D36]">
                Your appointment is confirmed
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#465873]">
                We saved your booking locally in My Appointments and prepared a
                calendar file for {confirmedAppointment.patientEmail}.
              </p>

              <div className="mt-7 rounded-xl border border-[#DCE6F5] bg-white p-5 sm:p-6 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#64758F]">Treatment</p>
                  <p className="font-semibold text-[#0F1D36] mt-0.5">
                    {confirmedAppointment.serviceName}
                  </p>
                  <p className="text-xs text-[#465873] tabular-nums mt-0.5">
                    {confirmedAppointment.duration} ·{' '}
                    {confirmedAppointment.priceDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64758F]">Specialist</p>
                  <p className="font-semibold text-[#0F1D36] mt-0.5">
                    {confirmedAppointment.doctorName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64758F]">Date & Time</p>
                  <p className="font-semibold text-[#0F1D36] mt-0.5 tabular-nums">
                    {confirmedAppointment.dateLabel}
                  </p>
                  <p className="text-xs text-[#2373F4] font-semibold tabular-nums mt-0.5">
                    {confirmedAppointment.timeSlot}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64758F]">Clinic Location</p>
                  <p className="font-semibold text-[#0F1D36] mt-0.5">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="text-xs text-[#465873] mt-0.5">
                    {CLINIC_INFO.cityStateZip}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => downloadIcs(confirmedAppointment)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2373F4] px-5 py-3 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[44px]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Calendar (.ics)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPanelTab('manage')}
                  className="rounded-lg border border-[#C6D6EE] bg-white px-5 py-3 text-sm font-semibold text-[#0F1D36] hover:border-[#2373F4] hover:text-[#2373F4] transition-colors cursor-pointer min-h-[44px]"
                >
                  View My Appointments
                </button>
                <button
                  type="button"
                  onClick={resetBookingFlow}
                  className="px-4 py-3 text-sm font-medium text-[#465873] hover:text-[#0F1D36] cursor-pointer"
                >
                  Book Another
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Interactive Stepper Area */}
            <div className="lg:col-span-8 rounded-2xl border border-[#DCE6F5] bg-white overflow-hidden">
              {/* Step header bar */}
              <div className="border-b border-[#E7EEF8] bg-[#F5F9FF] px-5 py-4 sm:px-7">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {STEP_LABELS.map((label, index) => {
                    const num = index + 1;
                    const isCurrent = step === num;
                    const isCompleted = step > num;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          if (num <= step || num <= 3) setStep(num);
                        }}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-white text-[#2373F4] border border-[#C6D6EE]'
                            : isCompleted
                            ? 'text-[#0F1D36] hover:bg-white/60'
                            : 'text-[#64758F]'
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums ${
                            isCurrent
                              ? 'bg-[#2373F4] text-white'
                              : isCompleted
                              ? 'bg-[#65D0F4]/35 text-[#0F1D36]'
                              : 'bg-[#E1EBF8] text-[#465873]'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            num
                          )}
                        </span>
                        <span className="truncate">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-5 sm:p-7">
                {step === 1 && (
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F1D36]">
                      Select your dental treatment
                    </h3>
                    <p className="mt-1 text-sm text-[#465873]">
                      Choose the primary reason for your visit.
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {DENTAL_SERVICES.map((service) => {
                        const active = selectedServiceId === service.id;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setSelectedServiceId(service.id)}
                            className={`text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                              active
                                ? 'border-[#2373F4] bg-[#F5F9FF]'
                                : 'border-[#DCE6F5] bg-white hover:border-[#578EF5]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-display text-sm font-bold text-[#0F1D36]">
                                {service.name}
                              </span>
                              <span
                                className={`h-4 w-4 shrink-0 rounded-full border mt-0.5 flex items-center justify-center ${
                                  active
                                    ? 'border-[#2373F4] bg-[#2373F4]'
                                    : 'border-[#94A8C7]'
                                }`}
                              >
                                {active && (
                                  <Check className="w-2.5 h-2.5 text-white" />
                                )}
                              </span>
                            </div>
                            <p className="mt-2 text-xs text-[#465873] tabular-nums">
                              {service.category} · {service.duration} · From{' '}
                              <span className="font-semibold text-[#0F1D36]">
                                {service.priceDisplay}
                              </span>
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-7 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#2373F4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[44px]"
                      >
                        <span>Choose Specialist</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F1D36]">
                      Select your preferred dentist
                    </h3>
                    <p className="mt-1 text-sm text-[#465873]">
                      Choose the first available clinician or pick a specialist.
                    </p>

                    <div className="mt-5 space-y-3">
                      <button
                        type="button"
                        onClick={() => setSelectedDoctorId('any')}
                        className={`w-full text-left rounded-xl border p-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          selectedDoctorId === 'any'
                            ? 'border-[#2373F4] bg-[#F5F9FF]'
                            : 'border-[#DCE6F5] bg-white hover:border-[#578EF5]'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="h-12 w-12 rounded-xl bg-[#ECF3FC] flex items-center justify-center text-[#2373F4] shrink-0">
                            <User className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold text-[#0F1D36]">
                              First Available Specialist
                            </p>
                            <p className="text-xs text-[#465873]">
                              We’ll match you with the earliest opening for{' '}
                              {selectedService.category.toLowerCase()} care.
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#2373F4] shrink-0">
                          Earliest slot
                        </span>
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {DOCTORS.map((doc) => {
                          const active = selectedDoctorId === doc.id;
                          const isRecommended =
                            selectedService.recommendedDoctorId === doc.id;
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => setSelectedDoctorId(doc.id)}
                              className={`text-left rounded-xl border p-3.5 flex items-center gap-3.5 transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#2373F4] bg-[#F5F9FF]'
                                  : 'border-[#DCE6F5] bg-white hover:border-[#578EF5]'
                              }`}
                            >
                              <div className="h-14 w-12 rounded-lg overflow-hidden bg-[#ECF3FC] shrink-0">
                                <SafeImage
                                  src={doc.image}
                                  alt={doc.name}
                                  className="h-full w-full object-cover object-top"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="font-display text-sm font-bold text-[#0F1D36] truncate">
                                  {doc.name}, {doc.credentials}
                                </p>
                                <p className="text-xs text-[#465873] truncate">
                                  {doc.role}
                                </p>
                                <p className="mt-1 text-xs font-medium text-[#2373F4]">
                                  {isRecommended
                                    ? 'Recommended for treatment'
                                    : `Next: ${doc.nextAvailable}`}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold text-[#465873] hover:text-[#0F1D36] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#2373F4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[44px]"
                      >
                        <span>Pick Date & Time</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F1D36]">
                      Choose a date and time
                    </h3>
                    <p className="mt-1 text-sm text-[#465873]">
                      All times are Pacific Time (San Diego clinic).
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold text-[#465873] mb-2.5">
                        Available days
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {upcomingDays.map((day) => {
                          const active = selectedDateISO === day.iso;
                          return (
                            <button
                              key={day.iso}
                              type="button"
                              onClick={() => {
                                setSelectedDateISO(day.iso);
                                setSelectedTime('');
                              }}
                              className={`rounded-xl border px-2 py-3 text-center transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#2373F4] bg-[#2373F4] text-white'
                                  : 'border-[#DCE6F5] bg-white text-[#0F1D36] hover:border-[#578EF5]'
                              }`}
                            >
                              <span
                                className={`block text-xs ${
                                  active ? 'text-white/85' : 'text-[#64758F]'
                                }`}
                              >
                                {day.weekday}
                              </span>
                              <span className="mt-0.5 block font-display text-lg font-bold tabular-nums">
                                {day.dayNum}
                              </span>
                              <span
                                className={`block text-[11px] ${
                                  active ? 'text-white/85' : 'text-[#64758F]'
                                }`}
                              >
                                {day.month}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 space-y-5">
                      <div>
                        <p className="text-xs font-semibold text-[#465873] mb-2.5 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#2373F4]" aria-hidden="true" />
                          <span>Morning</span>
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                          {MORNING_SLOTS.map((slot) => {
                            const disabled =
                              unavailableSlots.has(slot) || userBookedSlots.has(slot);
                            const active = selectedTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={disabled}
                                onClick={() => setSelectedTime(slot)}
                                className={`rounded-lg border px-3 py-2.5 text-sm font-medium tabular-nums transition-colors min-h-[42px] ${
                                  disabled
                                    ? 'border-[#EDF3FC] bg-[#F5F9FF] text-[#94A8C7] line-through cursor-not-allowed'
                                    : active
                                    ? 'border-[#2373F4] bg-[#2373F4] text-white cursor-pointer'
                                    : 'border-[#DCE6F5] bg-white text-[#0F1D36] hover:border-[#2373F4] hover:text-[#2373F4] cursor-pointer'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-[#465873] mb-2.5 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#2373F4]" aria-hidden="true" />
                          <span>Afternoon</span>
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                          {AFTERNOON_SLOTS.map((slot) => {
                            const disabled =
                              unavailableSlots.has(slot) || userBookedSlots.has(slot);
                            const active = selectedTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={disabled}
                                onClick={() => setSelectedTime(slot)}
                                className={`rounded-lg border px-3 py-2.5 text-sm font-medium tabular-nums transition-colors min-h-[42px] ${
                                  disabled
                                    ? 'border-[#EDF3FC] bg-[#F5F9FF] text-[#94A8C7] line-through cursor-not-allowed'
                                    : active
                                    ? 'border-[#2373F4] bg-[#2373F4] text-white cursor-pointer'
                                    : 'border-[#DCE6F5] bg-white text-[#0F1D36] hover:border-[#2373F4] hover:text-[#2373F4] cursor-pointer'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {errors.time && (
                      <p className="mt-4 text-sm font-medium text-rose-600">
                        {errors.time}
                      </p>
                    )}

                    <div className="mt-7 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold text-[#465873] hover:text-[#0F1D36] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!selectedTime) {
                            setErrors({ time: 'Please select an available time slot.' });
                            return;
                          }
                          setErrors({});
                          setStep(4);
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#2373F4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[44px]"
                      >
                        <span>Enter Patient Details</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <form onSubmit={validateAndSubmit} noValidate>
                    <h3 className="font-display text-lg font-bold text-[#0F1D36]">
                      Patient details & confirmation
                    </h3>
                    <p className="mt-1 text-sm text-[#465873]">
                      We only use these details to confirm your appointment.
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="patient-name"
                          className="block text-xs font-semibold text-[#0F1D36] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="patient-name"
                          type="text"
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="Jordan Alvarez"
                          className="w-full rounded-lg border border-[#C6D6EE] bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] focus:border-[#2373F4] focus:outline-none min-h-[44px]"
                        />
                        {errors.patientName && (
                          <p className="mt-1 text-xs text-rose-600">
                            {errors.patientName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="patient-phone"
                          className="block text-xs font-semibold text-[#0F1D36] mb-1.5"
                        >
                          Mobile Phone
                        </label>
                        <input
                          id="patient-phone"
                          type="tel"
                          value={patientPhone}
                          onChange={(e) => setPatientPhone(e.target.value)}
                          placeholder="(619) 555-0148"
                          className="w-full rounded-lg border border-[#C6D6EE] bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] focus:border-[#2373F4] focus:outline-none min-h-[44px]"
                        />
                        {errors.patientPhone && (
                          <p className="mt-1 text-xs text-rose-600">
                            {errors.patientPhone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="patient-email"
                          className="block text-xs font-semibold text-[#0F1D36] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="patient-email"
                          type="email"
                          value={patientEmail}
                          onChange={(e) => setPatientEmail(e.target.value)}
                          placeholder="jordan@example.com"
                          className="w-full rounded-lg border border-[#C6D6EE] bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] focus:border-[#2373F4] focus:outline-none min-h-[44px]"
                        />
                        {errors.patientEmail && (
                          <p className="mt-1 text-xs text-rose-600">
                            {errors.patientEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="patient-insurance"
                          className="block text-xs font-semibold text-[#0F1D36] mb-1.5"
                        >
                          Insurance or Payment
                        </label>
                        <select
                          id="patient-insurance"
                          value={insurance}
                          onChange={(e) => setInsurance(e.target.value)}
                          className="w-full rounded-lg border border-[#C6D6EE] bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] focus:border-[#2373F4] focus:outline-none min-h-[44px]"
                        >
                          {INSURANCE_PROVIDERS.map((plan) => (
                            <option key={plan} value={plan}>
                              {plan}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-4">
                      <span className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
                        Visit type
                      </span>
                      <div className="inline-flex rounded-lg bg-[#ECF3FC] p-1 gap-1">
                        <button
                          type="button"
                          onClick={() => setPatientType('new')}
                          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            patientType === 'new'
                              ? 'bg-white text-[#0F1D36]'
                              : 'text-[#465873]'
                          }`}
                        >
                          New Patient
                        </button>
                        <button
                          type="button"
                          onClick={() => setPatientType('returning')}
                          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            patientType === 'returning'
                              ? 'bg-white text-[#0F1D36]'
                              : 'text-[#465873]'
                          }`}
                        >
                          Returning Patient
                        </button>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="patient-notes"
                        className="block text-xs font-semibold text-[#0F1D36] mb-1.5"
                      >
                        Symptoms, sensitivity, or notes (optional)
                      </label>
                      <textarea
                        id="patient-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share any dental anxiety, sensitivity, or questions for the doctor."
                        className="w-full rounded-lg border border-[#C6D6EE] bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] focus:border-[#2373F4] focus:outline-none"
                      />
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold text-[#465873] hover:text-[#0F1D36] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Back</span>
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#2373F4] px-6 py-3 text-sm font-semibold text-white hover:bg-[#185ED1] transition-colors cursor-pointer min-h-[46px]"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Confirm Appointment</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Live Appointment Summary Sidebar */}
            <aside className="lg:col-span-4 rounded-2xl border border-[#DCE6F5] bg-[#F5F9FF] p-6">
              <h3 className="font-display text-base font-bold text-[#0F1D36]">
                Appointment Summary
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="pb-4 border-b border-[#DCE6F5]">
                  <dt className="text-xs text-[#64758F]">Selected Treatment</dt>
                  <dd className="mt-1 font-semibold text-[#0F1D36]">
                    {selectedService.name}
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#465873] tabular-nums">
                    {selectedService.duration} · Self-pay from{' '}
                    {selectedService.priceDisplay}
                  </dd>
                </div>

                <div className="pb-4 border-b border-[#DCE6F5]">
                  <dt className="text-xs text-[#64758F]">Specialist</dt>
                  <dd className="mt-1 font-semibold text-[#0F1D36]">
                    {selectedDoctor
                      ? `${selectedDoctor.name}, ${selectedDoctor.credentials}`
                      : 'First Available Specialist'}
                  </dd>
                </div>

                <div className="pb-4 border-b border-[#DCE6F5]">
                  <dt className="text-xs text-[#64758F]">Date & Time</dt>
                  <dd className="mt-1 font-semibold text-[#0F1D36]">
                    {selectedDay.fullLabel}
                  </dd>
                  <dd className="mt-0.5 text-xs font-semibold text-[#2373F4] tabular-nums">
                    {selectedTime || 'Not selected yet'}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[#64758F]">Location</dt>
                  <dd className="mt-1 font-medium text-[#0F1D36]">
                    {CLINIC_INFO.address}
                  </dd>
                  <dd className="text-xs text-[#465873]">
                    {CLINIC_INFO.cityStateZip}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-xl bg-[#F2F7A0]/70 px-4 py-3 text-xs text-[#0F1D36] leading-relaxed">
                Free rescheduling or cancellation up to 24 hours before your
                scheduled visit.
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
