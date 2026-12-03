import { BadgeCheck, ExternalLink, FlaskConical, IndianRupee, Leaf, MapPin } from 'lucide-react'
import { reasons, shop } from '@/lib/shop-data'

const icons = [BadgeCheck, Leaf, IndianRupee, FlaskConical]

export function WhyUs() {
  return (
    <section id="ka-amhi" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:items-start">
        <div className="flex flex-col gap-3">
          <h2 className="text-balance font-serif text-3xl font-bold text-primary md:text-4xl">शेतकरी आमच्यावर विश्वास का ठेवतात?</h2>
          <p className="leading-relaxed text-muted-foreground">
            आम्ही फक्त औषध विकत नाही - तुमच्या पिकाची समस्या समजून घेऊन योग्य उपाय सुचवतो.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <h3 className="font-serif text-lg font-bold text-foreground">आमच्या शाखा</h3>
            <ul className="flex flex-col gap-3">
              {shop.branches.map((b) => (
                <li key={b.mapHref}>
                  <a
                    href={b.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground transition-colors hover:border-primary"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-1 flex-col">
                      <span className="font-semibold">{b.label}</span>
                      <span className="text-sm text-muted-foreground">गूगल मॅपवर पत्ता पहा</span>
                    </span>
                    <ExternalLink className="size-4 text-muted-foreground" aria-hidden="true" />
                    <span className="sr-only">(नवीन टॅबमध्ये उघडेल)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2">
          {reasons.map((r, i) => {
            const Icon = icons[i]
            return (
              <li key={r.title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-xl font-bold text-foreground">{r.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
