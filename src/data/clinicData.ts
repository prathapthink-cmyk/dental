/**
 * Central, editable clinic configuration.
 * All sample values below should be replaced with the real clinic details.
 */
export const clinic = {
  name: 'Dhinakaran Dental Clinic',
  logo: {
    first: 'Dhinakaran',
    second: 'Dental Clinic',
  },
  subtitle: 'Elite Smile Designer',
  fullName: 'Dhinakaran Dental Clinic & Orthodontic Centre',
  tagline: 'Elite Smile Designer',
  description:
    'Dhinakaran Dental Clinic & Orthodontic Centre in Meenakshipuram, Nagercoil offers complete family dental care - cleaning, fillings, root canals, implants, braces and teeth whitening - with modern technology and a gentle approach.',
  /** Production URL (used for canonical, Open Graph and structured data). */
  siteUrl: 'https://nagercoil-dental.pages.dev',
  phone: {
    display: '+91 63838 05694',
    /** Digits only with country code, used for tel: links. */
    tel: '+916383805694',
  },
  /** WhatsApp number: country code + number, digits only, no "+" sign. */
  whatsappNumber: '916383805694',
  whatsappGreeting:
    'Hello Dhinakaran Dental Clinic & Orthodontic Centre, I would like to book an appointment.',
  email: 'hello@dhinakarandental.example',
  address: {
    street:
      'Shop 2, First Floor, Near Ganga Jewellers Parking, Thiruvalluvar Street, Meenakshipuram, Vadiveeswaram Village',
    city: 'Nagercoil',
    region: 'Tamil Nadu',
    postalCode: '629001',
    country: 'IN',
  },
  /** Approx. pin for Meenakshipuram / Thiruvalluvar Street, Nagercoil. */
  geo: { latitude: 8.1698, longitude: 77.4195 },
  hours: [
    { days: 'Monday - Saturday', time: '9:30 AM - 1:00 PM, 4:30 PM - 8:30 PM' },
    { days: 'Sunday', time: '12:00 PM - 8:00 PM' },
  ],
  /** schema.org openingHoursSpecification, keep in sync with `hours`. */
  openingHoursSpec: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '13:00',
    },
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '16:30',
      closes: '20:30',
    },
    { dayOfWeek: ['Sunday'], opens: '12:00', closes: '20:00' },
  ],
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
    x: 'https://x.com/',
  },
  /**
   * Google Maps embed for Meenakshipuram, Nagercoil.
   * Replace with Share > Embed a map from Google Maps for the exact shop pin if needed.
   */
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Thiruvalluvar+Street+Meenakshipuram+Nagercoil+629001&hl=en&z=16&output=embed',
  mapSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+2+Thiruvalluvar+Street+Meenakshipuram+Nagercoil+629001',
} as const

export const formattedAddress = [
  clinic.address.street,
  `${clinic.address.city}, ${clinic.address.region} ${clinic.address.postalCode}`,
].join(', ')

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const

export const whatsappUrl = (message: string = clinic.whatsappGreeting) =>
  `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`
