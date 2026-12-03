import Image from 'next/image'
import { Phone } from 'lucide-react'
import { shop } from '@/lib/shop-data'

const links = [
  { href: '#vibhag', label: 'औषधे' },
  { href: '#utpadane', label: 'खते' },
  { href: '#utpadane', label: 'बियाणे' },
  { href: '#ka-amhi', label: 'आमच्याबद्दल' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#" className="flex items-center gap-2">
          <Image
            src="/images/kvb-logo.jpeg"
            alt="KVB लोगो - १९६६ पासून"
            width={48}
            height={48}
            className="size-12 rounded-full object-contain"
            priority
          />
          <span className="text-right font-serif text-xl font-bold leading-tight text-primary">{shop.name}</span>
        </a>
        <nav aria-label="मुख्य मेनू" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="font-medium text-foreground transition-colors hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={shop.phoneHref}
          className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          <Phone className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">कॉल करा</span>
          <span className="sr-only sm:hidden">कॉल करा</span>
        </a>
      </div>
    </header>
  )
}
