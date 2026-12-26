import { CLINIC_INFO } from '../data/clinicData';

export function Footer() {
  return (
    <footer className="bg-[#0F1D36] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-3 text-sm text-[#B7C7E1] leading-relaxed max-w-xs">
              Modern preventive, cosmetic, restorative, and orthodontic dental
              care in downtown San Diego with transparent flat-rate pricing.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B7C7E1]">
              <li>
                <a href="#services" className="hover:text-[#65D0F4] transition-colors">
                  Dental Services
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-[#65D0F4] transition-colors">
                  Our Doctors
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#65D0F4] transition-colors">
                  Prices & Packages
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#65D0F4] transition-colors">
                  Patient Reviews
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#65D0F4] transition-colors">
                  Online Booking
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">
              Clinic Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B7C7E1]">
              {CLINIC_INFO.hours.map((entry) => (
                <li key={entry.days}>
                  <span className="block text-white font-medium">
                    {entry.days}
                  </span>
                  <span className="tabular-nums">{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">
              Visit & Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#B7C7E1]">
              <p>
                {CLINIC_INFO.address}
                <br />
                {CLINIC_INFO.cityStateZip}
              </p>
              <p className="tabular-nums">
                Appointments:{' '}
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="text-white hover:text-[#65D0F4] transition-colors"
                >
                  {CLINIC_INFO.phone}
                </a>
              </p>
              <p className="tabular-nums">
                Urgent Care:{' '}
                <a
                  href={`tel:${CLINIC_INFO.emergencyPhone}`}
                  className="text-[#F2F7A0] hover:underline"
                >
                  {CLINIC_INFO.emergencyPhone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-[#65D0F4] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9BB0D1]">
          <p>© {new Date().getFullYear()} Clearview Dental. All rights reserved.</p>
          <p>HIPAA-conscious online scheduling · Wheelchair accessible · Free garage validation</p>
        </div>
      </div>
    </footer>
  );
}
