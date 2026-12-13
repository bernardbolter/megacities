import Link from 'next/link'
import Insta from '@/components/svg/Insta'
import TikTok from '@/components/svg/TikTok'

/** Footer below the portrait row — socials + legal/archive links. */
export default function SiteFooter({ lng }) {
  const links = [
    { href: `/${lng}/contact`, label: 'Contact' },
    { href: `/${lng}/about`, label: 'Imprint' },
    { href: `/${lng}/about#privacy`, label: 'Privacy' },
    { href: `/${lng}/series`, label: 'Archive' },
  ]

  return (
    <footer className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 px-gutter py-4 text-[10px] uppercase tracking-[0.08em] text-light opacity-40">
      <a
        href="https://instagram.com"
        className="inline-flex h-7 w-7 items-center justify-center text-light opacity-80 transition-opacity duration-fast ease-default hover:opacity-100 [&>svg]:h-[18px] [&>svg]:w-[18px]"
        aria-label="Instagram"
      >
        <Insta />
      </a>
      <a
        href="https://tiktok.com"
        className="inline-flex h-7 w-7 items-center justify-center text-light opacity-80 transition-opacity duration-fast ease-default hover:opacity-100 [&>svg]:h-[18px] [&>svg]:w-[18px]"
        aria-label="TikTok"
      >
        <TikTok />
      </a>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-light no-underline transition-opacity duration-fast ease-default hover:opacity-80"
        >
          {link.label}
        </Link>
      ))}
    </footer>
  )
}
