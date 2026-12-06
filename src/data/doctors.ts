import doctor2 from '../assets/images/doctor-2.webp'
import doctorDhinakaran from '../assets/images/doctor-dhinakaran.webp'

export interface Doctor {
  id: string
  name: string
  qualification: string
  specialization: string
  description: string
  experience: string
  image: string
  imageAlt: string
}

/** Doctor profiles — edit this list to update the Doctors section. */
export const doctors: Doctor[] = [
  {
    id: 'dhinakaran',
    name: 'Dr. Dhinakaran',
    qualification: 'BDS, MDS',
    specialization: 'Dental & Orthodontic Specialist',
    description:
      'Provides complete family dental care and orthodontic treatment with a gentle, patient-focused approach.',
    experience: 'Experienced',
    image: doctorDhinakaran,
    imageAlt: 'Dr. Dhinakaran performing a dental procedure at Dhinakaran Dental Clinic',
  },
  {
    id: 'arjun-mehta',
    name: 'Dr. Arjun Mehta',
    qualification: 'BDS, MDS (Endodontics)',
    specialization: 'Root Canal & Implant Specialist',
    description: 'Experienced in painless root canal therapy and implant-supported tooth replacement.',
    experience: '15+ years',
    image: doctor2,
    imageAlt: 'Dr. Arjun Mehta, endodontist and implant specialist, in clinic attire',
  },
]
