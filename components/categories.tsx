import Image from 'next/image'
import { categories } from '@/lib/shop-data'

export function Categories() {
  return (
    <section id="vibhag" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24">
      <div className="flex flex-col gap-2">
        <h2 className="text-balance font-serif text-3xl font-bold text-primary md:text-4xl">आमची कृषी उत्पादने</h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          आपल्या शेतीच्या प्रत्येक गरजेसाठी दर्जेदार खते, बियाणे आणि पीक संरक्षण उत्पादने
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {categories.map((c) => (
          <article key={c.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-[4/3]">
              <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-6">
              <h3 className="font-serif text-2xl font-bold text-card-foreground">{c.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{c.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
