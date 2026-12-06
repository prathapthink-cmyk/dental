import logoImg from '../../assets/images/logo.webp'
import { clinic } from '../../data/clinicData'

interface LogoProps {
  /** Slightly brighter treatment for dark backgrounds. */
  light?: boolean
  href?: string
}

export default function Logo({ light = false, href = '#home' }: LogoProps) {
  return (
    <a
      href={href}
      className="flex min-w-0 shrink items-center"
      aria-label={`${clinic.fullName} home`}
    >
      <img
        src={logoImg}
        alt={clinic.fullName}
        width={404}
        height={112}
        decoding="async"
        className={`h-12 w-auto max-w-[min(100%,220px)] object-contain object-left sm:h-14 sm:max-w-[260px] ${
          light ? 'rounded-md bg-white px-1.5 py-1' : ''
        }`}
      />
    </a>
  )
}
