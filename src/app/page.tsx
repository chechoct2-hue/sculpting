import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Marquee } from '@/components/sections/Marquee'
import { ForWho } from '@/components/sections/ForWho'
import { Collections } from '@/components/sections/Collections'
import { Features } from '@/components/sections/Features'
import { Process } from '@/components/sections/Process'
import { Quote } from '@/components/sections/Quote'
import { Social } from '@/components/sections/Social'
import { SocialReels } from '@/components/sections/SocialReels'
import { PageBackground } from '@/components/ui/PageBackground'
import { ScrollProgress } from '@/components/ui/ScrollProgress'

export default function Home() {
  return (
    <>
      {/* Fixed global background — sits behind everything */}
      <PageBackground />
      {/* Scroll progress bar */}
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="relative z-10 flex flex-col w-full">
        <Hero />
        <Marquee />
        <ForWho />
        <Collections />
        <Features />
        <Process />
        <Quote />
        <Social />
        <SocialReels />
      </main>
      <Footer />
    </>
  )
}
