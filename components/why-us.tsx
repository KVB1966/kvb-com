import { BadgeCheck, FlaskConical, IndianRupee, Leaf } from 'lucide-react'
import { reasons } from '@/lib/shop-data'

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
