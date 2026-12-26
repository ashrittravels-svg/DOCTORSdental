import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { PricingSection } from './components/PricingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(
    null
  );
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string | null>(
    null
  );

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookService = useCallback(
    (serviceId: string, doctorId?: string) => {
      setPreselectedServiceId(serviceId);
      setPreselectedDoctorId(doctorId || null);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleBookDoctor = useCallback(
    (doctorId: string) => {
      setPreselectedServiceId(null);
      setPreselectedDoctorId(doctorId);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleClearPreselection = useCallback(() => {
    setPreselectedServiceId(null);
    setPreselectedDoctorId(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1D36]">
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectServiceToBook={handleBookService} />
        <DoctorsSection onBookWithDoctor={handleBookDoctor} />
        <PricingSection onSelectServiceToBook={(id) => handleBookService(id)} />
        <ReviewsSection onBookClick={scrollToBooking} />
        <BookingSection
          preselectedServiceId={preselectedServiceId}
          preselectedDoctorId={preselectedDoctorId}
          onClearPreselection={handleClearPreselection}
        />
      </main>

      <Footer />
    </div>
  );
}
