'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { categories, products, shop, type CategoryId } from '@/lib/shop-data'
import { cn } from '@/lib/utils'

type Filter = 'all' | CategoryId

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'सर्व' },
  ...categories.map((c) => ({ id: c.id as Filter, label: c.title })),
]

export function ProductList() {
  const [active, setActive] = useState<Filter>('all')
  const visible = active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <section id="utpadane" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="flex flex-col gap-2">
          <h2 className="text-balance font-serif text-3xl font-bold text-primary md:text-4xl">उपलब्ध उत्पादने</h2>
          <p className="max-w-2xl leading-relaxed text-secondary-foreground">
            ताज्या दरांसाठी व उपलब्धतेसाठी आम्हाला कॉल किंवा व्हॉट्सॲप करा.
          </p>
        </div>

        <div role="group" aria-label="उत्पादन विभाग निवडा" className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              aria-pressed={active === f.id}
              className={cn(
                'rounded-full border px-5 py-2 font-semibold transition-colors',
                active === f.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-card-foreground hover:border-primary',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => {
            const cat = categories.find((c) => c.id === p.category)
            return (
              <li key={p.name} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
                <span className="w-fit rounded-full bg-muted px-3 py-0.5 text-sm font-medium text-muted-foreground">
                  {cat?.title}
                </span>
                <h3 className="font-serif text-xl font-bold text-card-foreground">{p.name}</h3>
                <dl className="flex flex-col gap-1 text-sm leading-relaxed">
                  <div className="flex gap-2">
                    <dt className="font-semibold text-foreground">उपयोग:</dt>
                    <dd className="text-muted-foreground">{p.use}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-semibold text-foreground">पॅकिंग:</dt>
                    <dd className="text-muted-foreground">{p.pack}</dd>
                  </div>
                </dl>
                <a
                  href={`${shop.whatsappHref}?text=${encodeURIComponent(`नमस्कार, मला "${p.name}" बद्दल माहिती व दर हवा आहे.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  दर विचारा
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
