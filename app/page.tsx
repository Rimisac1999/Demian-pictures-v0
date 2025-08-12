import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'

import BusinessModel from '@/components/BusinessModel'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24 sm:pt-28">
        <Hero />
        <About />
        {/*<Projects />*/}

        <BusinessModel />
        {/* <Contact /> */}
        <Footer />
      </main>
    </>
  )
} 