export type ServiceCategory =
  | 'All'
  | 'Preventive'
  | 'Cosmetic'
  | 'Restorative'
  | 'Orthodontics';

export interface DentalService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  duration: string;
  priceFrom: number;
  priceDisplay: string;
  insuranceCovered: string;
  shortDesc: string;
  fullDesc: string;
  included: string[];
  preparation: string;
  recovery: string;
  recommendedDoctorId: string;
  featured?: boolean;
  image?: string;
}

export interface Doctor {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialty: Exclude<ServiceCategory, 'All'> | 'Surgery';
  experienceYears: number;
  education: string;
  languages: string[];
  nextAvailable: string;
  image: string;
  bio: string;
  focusAreas: string[];
  memberships: string[];
}

export interface PriceItem {
  id: string;
  serviceId: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  duration: string;
  selfPayPrice: string;
  withInsurance: string;
  note: string;
}

export interface CarePackage {
  id: string;
  name: string;
  audience: string;
  price: number;
  billingLabel: string;
  savingsText: string;
  recommended?: boolean;
  description: string;
  included: string[];
  serviceId: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  treatment: string;
  category: 'Cosmetic' | 'Implants' | 'Orthodontics' | 'Routine Care';
  rating: number;
  date: string;
  doctorName: string;
  headline: string;
  quote: string;
  verifiedSource: string;
}

export interface Appointment {
  id: string;
  reference: string;
  serviceId: string;
  serviceName: string;
  priceDisplay: string;
  duration: string;
  doctorId: string;
  doctorName: string;
  dateISO: string;
  dateLabel: string;
  timeSlot: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientType: 'new' | 'returning';
  insurance: string;
  notes: string;
  createdAt: string;
  status: 'Confirmed' | 'Cancelled';
}

export const CLINIC_INFO = {
  name: 'Clearview Dental',
  address: '420 Harborview Blvd, Suite 300',
  cityStateZip: 'San Diego, CA 92101',
  phone: '(619) 555-0194',
  emergencyPhone: '(619) 555-0199',
  email: 'appointments@clearviewdental.example',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 6:30 PM' },
    { days: 'Saturday', time: '9:00 AM – 3:00 PM' },
    { days: 'Sunday', time: 'Urgent Care On-Call' },
  ],
  heroImage: '/src/assets/images/hero_dental_suite_1798264381090.jpg',
  diagnosticsImage: '/src/assets/images/service_digital_scan_1798264382154.jpg',
};

export const CLINIC_STATS = [
  { value: '18,400+', label: 'Patients cared for since 2012' },
  { value: '4.9 / 5', label: 'Average across 1,280 verified reviews' },
  { value: '4', label: 'Board-certified specialists on site' },
  { value: 'Same-Week', label: 'New patient & urgent care openings' },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'comprehensive-exam',
    number: '01',
    name: 'Comprehensive Exam & 3D Digital Scan',
    category: 'Preventive',
    duration: '60 min',
    priceFrom: 145,
    priceDisplay: '$145',
    insuranceCovered: 'Typically 100% covered',
    shortDesc:
      'Radiation-reduced digital X-rays, intraoral 3D scan, periodontal screening, and a plain-language care roadmap.',
    fullDesc:
      'Every new patient visit starts with a thorough baseline assessment using optical 3D scanning instead of putty impressions. Your dentist walks you through high-resolution imaging on screen so every recommendation is clear before treatment begins.',
    included: [
      'Low-dose digital bitewing & panoramic X-rays',
      'Optical 3D intraoral arch scan',
      'Gum health charting & oral cancer screening',
      'Written treatment & insurance estimate',
    ],
    preparation: 'Bring a photo ID, insurance card if applicable, and a list of current medications.',
    recovery: 'No downtime. Resume eating and brushing immediately.',
    recommendedDoctorId: 'dr-thomas-reid',
    featured: true,
    image: CLINIC_INFO.diagnosticsImage,
  },
  {
    id: 'teeth-whitening',
    number: '02',
    name: 'In-Office Enamel Whitening',
    category: 'Cosmetic',
    duration: '75 min',
    priceFrom: 390,
    priceDisplay: '$390',
    insuranceCovered: 'Self-pay / HSA eligible',
    shortDesc:
      'Sensitivity-managed LED brightening that lifts coffee, tea, and age stains up to 6 shades in one visit.',
    fullDesc:
      'Formulated with desensitizing potassium nitrate and enamel-safe hydrogen peroxide gel, our single-session brightening protocol delivers even, natural results without chalky over-whitening.',
    included: [
      'Pre-treatment shade measurement & lip barrier',
      'Three 15-minute clinical brightening cycles',
      'Post-care enamel remineralizing serum',
      'Custom touch-up tray consultation',
    ],
    preparation: 'We recommend a routine cleaning within the past 6 months for even results.',
    recovery: 'Avoid dark coffee, tea, or red wine for 48 hours.',
    recommendedDoctorId: 'dr-elena-ramirez',
  },
  {
    id: 'porcelain-veneers',
    number: '03',
    name: 'Porcelain Veneers & Bonding',
    category: 'Cosmetic',
    duration: '2 visits',
    priceFrom: 1150,
    priceDisplay: '$1,150 / tooth',
    insuranceCovered: 'HSA / 0% APR financing',
    shortDesc:
      'Ultra-thin layered ceramic restorations designed digitally to match neighboring tooth translucency.',
    fullDesc:
      'Whether repairing a single chipped incisor or reshaping an entire smile line, our conservative preparation preserves maximum natural enamel and previews your final smile with temporary mockups.',
    included: [
      'Digital smile design & facial proportion review',
      'Hand-shaded ceramic lab fabrication',
      'Temporary preview veneers',
      'Precision adhesive bonding & bite polish',
    ],
    preparation: 'Includes a consultation visit to align on shape, shade, and budget.',
    recovery: 'Mild gum tenderness resolves within 2–3 days.',
    recommendedDoctorId: 'dr-elena-ramirez',
  },
  {
    id: 'dental-implants',
    number: '04',
    name: 'Single-Tooth Dental Implants',
    category: 'Restorative',
    duration: '90 min',
    priceFrom: 2950,
    priceDisplay: '$2,950',
    insuranceCovered: 'Partial PPO coverage',
    shortDesc:
      '3D-guided biocompatible titanium implant placement with a custom-milled porcelain crown.',
    fullDesc:
      'Guided surgery uses your cone-beam CT scan to place the implant accurately through a minimal incision, reducing chair time and speeding healing while protecting surrounding bone.',
    included: [
      '3D CBCT bone density & nerve mapping',
      'Biocompatible titanium implant fixture',
      'Custom abutment & zirconia crown',
      'All post-operative follow-up visits',
    ],
    preparation: 'A brief surgical consultation reviews medical history and sedation options.',
    recovery: 'Most patients return to desk work the next day; soft foods for 5–7 days.',
    recommendedDoctorId: 'dr-michael-adebayo',
  },
  {
    id: 'clear-aligners',
    number: '05',
    name: 'Clear Aligner Orthodontics',
    category: 'Orthodontics',
    duration: '6–14 mo',
    priceFrom: 3400,
    priceDisplay: '$3,400',
    insuranceCovered: 'Up to $2,000 ortho benefit',
    shortDesc:
      'Virtually invisible removable trays monitored every 6 weeks by an orthodontist for precise bite correction.',
    fullDesc:
      'Treat crowding, spacing, and bite misalignment discreetly with custom-trimmed aligners fabricated directly from your 3D digital scan—no messy impressions or metal brackets.',
    included: [
      '3D simulation showing expected tooth movement',
      'Full series of custom clear aligner trays',
      'Mid-course refinement trays if needed',
      'Two sets of clear post-treatment retainers',
    ],
    preparation: 'Teeth and gums should be free of active decay before starting aligners.',
    recovery: 'Mild pressure during the first 2 days of each new tray set.',
    recommendedDoctorId: 'dr-sophia-lee',
  },
  {
    id: 'ceramic-crowns',
    number: '06',
    name: 'Metal-Free Ceramic Crowns',
    category: 'Restorative',
    duration: '90 min',
    priceFrom: 1290,
    priceDisplay: '$1,290',
    insuranceCovered: 'Typically 50% covered',
    shortDesc:
      'Durable zirconia and lithium-disilicate crowns milled to restore cracked or heavily filled teeth seamlessly.',
    fullDesc:
      'Digital margins eliminate dark metal gumlines and ensure a tight seal against future decay. Each crown is color-matched in natural daylight before permanent cementation.',
    included: [
      'Optical shade matching & digital preparation scan',
      'Protective temporary crown',
      'Custom monolithic zirconia restoration',
      'Occlusal bite adjustment',
    ],
    preparation: 'Local anesthesia ensures a completely comfortable procedure.',
    recovery: 'Eat normally once numbness wears off; avoid sticky foods while wearing a temporary.',
    recommendedDoctorId: 'dr-elena-ramirez',
  },
  {
    id: 'routine-hygiene',
    number: '07',
    name: 'Gentle Hygiene & Ultrasonic Cleaning',
    category: 'Preventive',
    duration: '45 min',
    priceFrom: 120,
    priceDisplay: '$120',
    insuranceCovered: 'Typically 100% covered',
    shortDesc:
      'Warm-water ultrasonic scaling, stain removal polishing, and personalized home-care coaching.',
    fullDesc:
      'Designed for comfort—even for sensitive gums—our heated water ultrasonic scalers lift stubborn tartar quietly without harsh scraping.',
    included: [
      'Full plaque & calculus ultrasonic removal',
      'Enamel-safe fine air polishing',
      'Optional fluoride varnish shield',
      'Interdental brushing & flossing plan',
    ],
    preparation: 'Brush normally before your appointment; let us know if any teeth feel sensitive.',
    recovery: 'Zero downtime.',
    recommendedDoctorId: 'dr-thomas-reid',
  },
  {
    id: 'emergency-care',
    number: '08',
    name: 'Same-Day Urgent Dental Relief',
    category: 'Restorative',
    duration: '45 min',
    priceFrom: 95,
    priceDisplay: '$95 exam',
    insuranceCovered: 'Most PPO plans accepted',
    shortDesc:
      'Priority appointments for toothaches, broken fillings, swelling, or chipped teeth with immediate pain relief.',
    fullDesc:
      'We reserve dedicated urgent blocks each morning and afternoon so patients experiencing pain or dental trauma can be diagnosed and stabilized the very same day.',
    included: [
      'Focused diagnostic exam & periapical X-ray',
      'Immediate stabilization & comfort measures',
      'Antibiotic or pain relief plan if indicated',
      'Clear cost breakdown for definitive repair',
    ],
    preparation: 'Call (619) 555-0199 immediately if you have facial swelling or a knocked-out tooth.',
    recovery: 'Depends on stabilizing treatment; follow-up scheduled promptly.',
    recommendedDoctorId: 'dr-michael-adebayo',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-elena-ramirez',
    name: 'Dr. Elena Ramirez',
    credentials: 'DDS',
    role: 'Lead Cosmetic & Restorative Dentist',
    specialty: 'Cosmetic',
    experienceYears: 14,
    education: 'DDS, Columbia University College of Dental Medicine',
    languages: ['English', 'Spanish'],
    nextAvailable: 'Tomorrow, 10:00 AM',
    image: '/src/assets/images/doctor_hannah_morales_1798264380617.jpg',
    bio: 'Dr. Ramirez combines conservative biomimetic techniques with digital smile architecture. She is known for unhurried consultations and ultra-natural ceramic restorations that respect each patient’s facial harmony.',
    focusAreas: [
      'Minimal-prep porcelain veneers',
      'Enamel brightening & bonding',
      'Full-mouth ceramic rehabilitation',
    ],
    memberships: [
      'American Academy of Cosmetic Dentistry',
      'California Dental Association',
    ],
  },
  {
    id: 'dr-michael-adebayo',
    name: 'Dr. Michael Adebayo',
    credentials: 'DMD',
    role: 'Oral Surgeon & Implant Specialist',
    specialty: 'Surgery',
    experienceYears: 16,
    education: 'DMD, University of Pennsylvania School of Dental Medicine',
    languages: ['English', 'French'],
    nextAvailable: 'Thu, 9:30 AM',
    image: '/src/assets/images/doctor_david_okafor_1798264382202.jpg',
    bio: 'Dr. Adebayo specializes in computer-guided dental implant placement, atraumatic extractions, and IV sedation dentistry. His calm bedside manner puts even anxious surgical patients immediately at ease.',
    focusAreas: [
      '3D-guided single & multi-tooth implants',
      'Bone grafting & sinus augmentation',
      'Gentle wisdom tooth removal & sedation',
    ],
    memberships: [
      'American Association of Oral & Maxillofacial Surgeons',
      'International Congress of Oral Implantologists',
    ],
  },
  {
    id: 'dr-sophia-lee',
    name: 'Dr. Sophia Lee',
    credentials: 'DDS, MS',
    role: 'Board-Certified Orthodontist',
    specialty: 'Orthodontics',
    experienceYears: 11,
    education: 'MS Orthodontics, UCSF School of Dentistry',
    languages: ['English', 'Mandarin', 'Korean'],
    nextAvailable: 'Fri, 1:15 PM',
    image: '/src/assets/images/doctor_meiling_chen_1798264382531.jpg',
    bio: 'Dr. Lee designs customized clear aligner and interceptive orthodontic plans for teens and adults. Using low-force biomechanics, she focuses equally on long-term jaw comfort and balanced aesthetics.',
    focusAreas: [
      'Adult & teen clear aligner therapy',
      'Early bite & airway evaluation',
      'Precision retention & TMJ balance',
    ],
    memberships: [
      'American Board of Orthodontics (Diplomate)',
      'Pacific Coast Society of Orthodontists',
    ],
  },
  {
    id: 'dr-thomas-reid',
    name: 'Dr. Thomas Reid',
    credentials: 'DMD',
    role: 'Preventive & Family Dentist',
    specialty: 'Preventive',
    experienceYears: 9,
    education: 'DMD, Harvard School of Dental Medicine',
    languages: ['English'],
    nextAvailable: 'Tomorrow, 8:30 AM',
    image: '/src/assets/images/doctor_samuel_bennett_1798264382869.jpg',
    bio: 'Dr. Reid cares for patients from childhood checkups through senior preventive health. He believes great dentistry prevents emergencies through transparent education, gentle technique, and early digital screening.',
    focusAreas: [
      'Comprehensive preventive exams',
      'Pediatric & adolescent dental care',
      'Periodontal health & tooth sensitivity',
    ],
    memberships: [
      'American Dental Association',
      'Academy of General Dentistry',
    ],
  },
];

export const FEE_SCHEDULE: PriceItem[] = [
  {
    id: 'fee-1',
    serviceId: 'comprehensive-exam',
    name: 'New Patient Exam & Digital X-Rays',
    category: 'Preventive',
    duration: '60 min',
    selfPayPrice: '$145',
    withInsurance: '$0 – $25',
    note: 'Includes 3D scan & written plan',
  },
  {
    id: 'fee-2',
    serviceId: 'routine-hygiene',
    name: 'Adult Ultrasonic Cleaning & Polish',
    category: 'Preventive',
    duration: '45 min',
    selfPayPrice: '$120',
    withInsurance: '$0',
    note: '2 visits/yr typically covered',
  },
  {
    id: 'fee-3',
    serviceId: 'teeth-whitening',
    name: 'In-Office LED Enamel Whitening',
    category: 'Cosmetic',
    duration: '75 min',
    selfPayPrice: '$390',
    withInsurance: 'Self-pay',
    note: 'Includes sensitivity serum',
  },
  {
    id: 'fee-4',
    serviceId: 'porcelain-veneers',
    name: 'Custom Porcelain Veneer (per tooth)',
    category: 'Cosmetic',
    duration: '2 visits',
    selfPayPrice: '$1,150',
    withInsurance: 'Self-pay',
    note: 'Digital smile mockup included',
  },
  {
    id: 'fee-5',
    serviceId: 'ceramic-crowns',
    name: 'All-Ceramic Zirconia Crown',
    category: 'Restorative',
    duration: '90 min',
    selfPayPrice: '$1,290',
    withInsurance: '$480 – $650',
    note: '5-year structural warranty',
  },
  {
    id: 'fee-6',
    serviceId: 'dental-implants',
    name: 'Single Dental Implant + Crown',
    category: 'Restorative',
    duration: '90 min',
    selfPayPrice: '$2,950',
    withInsurance: '$1,650 – $2,100',
    note: '3D CBCT guide included',
  },
  {
    id: 'fee-7',
    serviceId: 'clear-aligners',
    name: 'Full Clear Aligner Program',
    category: 'Orthodontics',
    duration: '6–14 mo',
    selfPayPrice: '$3,400',
    withInsurance: '$1,400 – $2,400',
    note: 'Retainers & refinements included',
  },
  {
    id: 'fee-8',
    serviceId: 'emergency-care',
    name: 'Same-Day Urgent Problem Exam',
    category: 'Restorative',
    duration: '45 min',
    selfPayPrice: '$95',
    withInsurance: '$0 – $35',
    note: 'Focused X-ray included',
  },
];

export const CARE_PACKAGES: CarePackage[] = [
  {
    id: 'pkg-preventive',
    name: 'Annual Preventive Membership',
    audience: 'Ideal for uninsured individuals & families',
    price: 299,
    billingLabel: 'per year',
    savingsText: 'Saves $210 annually',
    description:
      'All core checkups and cleanings bundled into one transparent yearly fee—no deductibles or waiting periods.',
    included: [
      '2 comprehensive exams & oral cancer screenings',
      '2 gentle ultrasonic cleanings & air polish',
      'All annual digital X-rays & 1 urgent exam',
      '15% off fillings, crowns, and night guards',
    ],
    serviceId: 'comprehensive-exam',
  },
  {
    id: 'pkg-smile-bright',
    name: 'Brighten & Refresh Bundle',
    audience: 'Complete hygiene reset + natural whitening',
    price: 440,
    billingLabel: 'one-time package',
    savingsText: 'Saves $135 vs. separate visits',
    recommended: true,
    description:
      'Our most booked pre-event package combining an ultrasonic cleaning, stain polish, and single-visit LED whitening.',
    included: [
      'Full ultrasonic cleaning & enamel air polish',
      'Single-session LED whitening (up to 6 shades)',
      'Desensitizing nano-hydroxyapatite serum',
      '3D shade tracking & take-home care kit',
    ],
    serviceId: 'teeth-whitening',
  },
  {
    id: 'pkg-aligner',
    name: 'Clear Aligner Smile Plan',
    audience: 'Comprehensive adult & teen alignment',
    price: 3400,
    billingLabel: 'or $284 / mo at 0% APR',
    savingsText: 'Includes $550 in retainers & scan',
    description:
      'Start-to-finish orthodontic treatment led by Dr. Sophia Lee with flexible monthly financing and zero hidden lab fees.',
    included: [
      '3D digital scan & simulated outcome preview',
      'Full custom tray set + refinement phase',
      'Routine check-ins every 6 weeks',
      '2 sets of clear retainers + whitening gel',
    ],
    serviceId: 'clear-aligners',
  },
];

export const RATING_BREAKDOWN = [
  { label: 'Clinical Quality & Comfort', score: 4.9, percent: 98 },
  { label: 'Office Cleanliness', score: 5.0, percent: 100 },
  { label: 'Transparent Pricing', score: 4.9, percent: 98 },
  { label: 'On-Time Wait Experience', score: 4.8, percent: 96 },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    patientName: 'Rachel Nguyen',
    treatment: 'Porcelain Veneers',
    category: 'Cosmetic',
    rating: 5,
    date: 'February 2026',
    doctorName: 'Dr. Elena Ramirez',
    headline: 'Subtle, natural results that still look like me',
    quote:
      'I chipped two front teeth years ago and dreaded looking overly artificial. Dr. Ramirez let me test a temporary mockup for a week so we could fine-tune the length. Friends tell me I look rested without ever spotting dental work.',
    verifiedSource: 'Verified Google Review',
  },
  {
    id: 'rev-2',
    patientName: 'Marcus Delgado',
    treatment: 'Single Dental Implant',
    category: 'Implants',
    rating: 5,
    date: 'January 2026',
    doctorName: 'Dr. Michael Adebayo',
    headline: 'Far easier and calmer than I imagined',
    quote:
      'After putting off a missing molar for three years out of anxiety, Dr. Adebayo mapped everything on the 3D scan and explained every step. I felt zero pain during the appointment and only needed ibuprofen for one evening.',
    verifiedSource: 'Verified Healthgrades Review',
  },
  {
    id: 'rev-3',
    patientName: 'Priya Subramanian',
    treatment: 'Clear Aligners',
    category: 'Orthodontics',
    rating: 5,
    date: 'December 2025',
    doctorName: 'Dr. Sophia Lee',
    headline: 'Done in 10 months with zero surprise charges',
    quote:
      'The upfront quote matched my final receipt to the dollar. Having Dr. Lee monitor progress every six weeks gave me real confidence—my lower crowding is completely corrected and my retainers fit comfortably.',
    verifiedSource: 'Verified Google Review',
  },
  {
    id: 'rev-4',
    patientName: 'Daniel Kowalski',
    treatment: 'Routine Exam & Cleaning',
    category: 'Routine Care',
    rating: 5,
    date: 'March 2026',
    doctorName: 'Dr. Thomas Reid',
    headline: 'Finally a clinic that respects appointment times',
    quote:
      'Booked online on Sunday night for a Tuesday morning slot. I waited less than five minutes, saw my own X-rays on the screen, and left with a clear preventive plan instead of an aggressive upsell.',
    verifiedSource: 'Verified Google Review',
  },
];

export const INSURANCE_PROVIDERS = [
  'Delta Dental PPO',
  'Cigna Dental',
  'Aetna PPO',
  'MetLife PDP Plus',
  'Guardian Dental',
  'UnitedHealthcare',
  'Self-Pay / HSA / FSA',
  'Not sure yet',
];

export const MORNING_SLOTS = ['8:30 AM', '9:15 AM', '10:00 AM', '10:45 AM', '11:30 AM'];
export const AFTERNOON_SLOTS = ['1:15 PM', '2:00 PM', '2:45 PM', '3:30 PM', '4:30 PM', '5:15 PM'];
