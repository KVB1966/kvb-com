'use client'

import { useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import { fertilizerBrands } from '@/lib/fertilizers'
import { shop } from '@/lib/shop-data'
import { cn } from '@/lib/utils'

export function FertilizerCatalog() {
  const [activeId, setActiveId] = useState(fertilizerBrands[0].id)
  const brand = fertilizerBrands.find((b) => b.id === activeId) ?? fertilizerBrands[0]

  return (
    <section className="bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:py-16">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-muted-foreground">अधिकृत विक्रेते</p>
          <div role="tablist" aria-label="कंपनी निवडा" className="flex flex-wrap gap-2">
            {fertilizerBrands.map((b) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={b.id === activeId}
                onClick={() => setActiveId(b.id)}
                className={cn(
                  'rounded-full border px-5 py-2 font-semibold transition-colors',
                  b.id === activeId
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-card-foreground hover:border-primary',
                )}
              >
                {b.brand}
              </button>
            ))}
          </div>
          <p className="max-w-3xl text-pretty leading-relaxed text-secondary-foreground">{brand.intro}</p>
        </div>

        {brand.groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h2 className="text-balance font-serif text-2xl font-bold text-primary md:text-3xl">{group.title}</h2>
              <p className="max-w-3xl leading-relaxed text-secondary-foreground">{group.description}</p>
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {group.items.map((item) => (
                <li
                  key={`${item.name}-${item.grade}`}
                  className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="font-serif text-xl font-bold text-card-foreground">{item.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-accent px-3 py-0.5 text-sm font-semibold text-accent-foreground">
                        {item.grade}
                      </span>
                      <span className="rounded-full bg-muted px-3 py-0.5 text-sm font-medium text-muted-foreground">
                        {item.type}
                      </span>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-2 text-sm leading-relaxed text-card-foreground">
                    {item.benefits.map((b) => (
                      <li key={b} className="flex gap-2">
                        <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`${shop.whatsappHref}?text=${encodeURIComponent(`नमस्कार, मला "${item.name} - ${item.grade}" बद्दल माहिती व दर हवा आहे.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    दर विचारा
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
