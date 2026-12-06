import gallery1 from '../assets/images/gallery-1.webp'
import gallery2 from '../assets/images/gallery-2.webp'
import gallery3 from '../assets/images/gallery-3.webp'
import gallery4 from '../assets/images/gallery-4.webp'
import gallery5 from '../assets/images/gallery-5.webp'
import gallery6 from '../assets/images/gallery-6.webp'

export interface GalleryItem {
  id: string
  image: string
  alt: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-1',
    image: gallery1,
    alt: 'Treatment room at Dhinakaran Dental Clinic with dental chair and equipment',
  },
  {
    id: 'gallery-2',
    image: gallery2,
    alt: 'Dentist examining a patient at Dhinakaran Dental Clinic',
  },
  {
    id: 'gallery-3',
    image: gallery3,
    alt: 'Modern dental chair and overhead light in the clinic treatment room',
  },
  {
    id: 'gallery-4',
    image: gallery4,
    alt: 'Dental procedure with dentist and assistant at Dhinakaran Dental Clinic',
  },
  {
    id: 'gallery-5',
    image: gallery5,
    alt: 'Awards and recognition wall at Dhinakaran Dental Clinic',
  },
  {
    id: 'gallery-6',
    image: gallery6,
    alt: 'Clinic wall with certificates, awards and before-after dental work display',
  },
]
