import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Categories } from '@/components/categories'
import { ProductList } from '@/components/product-list'
import { WhyUs } from '@/components/why-us'
import { Contact } from '@/components/contact'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Categories />
        <ProductList />
        <WhyUs />
        <Contact />
      </main>
    </>
  )
}
