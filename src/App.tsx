import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Artisans, BrandFocus, Collection, CuratedEdit, Journal } from './components/Sections'
import { Footer } from './components/Footer'
import { Living } from './components/Living'
import { Intro } from './components/Intro'
import { Rails } from './components/Rails'
import { useSmoothScroll } from './components/motion'

export default function App() {
  useSmoothScroll()
  const [bag, setBag] = useState(0)

  return (
    <div id="top" className="relative overflow-x-clip bg-white">
      <Rails />
      <Intro />
      <div id="site" />
      <Header bag={bag} />
      <main className="relative mx-auto max-w-[1200px]">
        {/* Architectural hairline column grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((c) => (
            <div key={c} className={`border-l border-hair last:border-r ${c > 1 ? 'hidden lg:block' : ''} ${c === 1 ? 'max-lg:border-r' : ''}`} />
          ))}
        </div>
        <Hero />
        <CuratedEdit />
        <Artisans />
        <Collection onAdd={() => setBag((b) => b + 1)} />
        <Living onAdd={() => setBag((b) => b + 1)} />
        <Journal />
        <BrandFocus />
      </main>
      <Footer />
    </div>
  )
}
