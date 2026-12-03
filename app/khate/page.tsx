import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { FertilizerCatalog } from '@/components/fertilizer-catalog'
import { Contact } from '@/components/contact'

export const metadata: Metadata = {
  title: 'खते | कृषी वस्तु भांडार',
  description: 'IPL, GSFC व महाधन कंपनीची दर्जेदार रासायनिक, संयुक्त आणि पाण्यात विरघळणारी खते.',
}

export default function KhatePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-background">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-12 md:py-16">
            <h1 className="text-balance font-serif text-4xl font-bold text-primary md:text-5xl">खते</h1>
            <p className="max-w-2xl text-pretty leading-relaxed text-foreground">
              शेतकऱ्यांच्या समृद्धीसाठी दर्जेदार खते. ताज्या दरांसाठी व उपलब्धतेसाठी आम्हाला कॉल किंवा व्हॉट्सॲप करा.
            </p>
          </div>
        </section>
        <FertilizerCatalog />
        <Contact />
      </main>
    </>
  )
}
