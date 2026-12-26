import { lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import FeaturedProjects from '../sections/FeaturedProjects'
import About from '../sections/About'
import Process from '../sections/Process'
import Contact from '../sections/Contact'
import CTASection from '../components/CTASection'

const ParticleCanvas = lazy(() => import('../components/ParticleCanvas'))

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <ParticleCanvas />
      </Suspense>
      <Helmet>
        <title>Hussain.dev — Modern Websites for Growing Businesses</title>
        <meta
          name="description"
          content="Hussain Mehdi — Freelance web developer building modern, responsive websites for restaurants, dental clinics, medical practices, salons, and small businesses."
        />
        <meta property="og:title" content="Hussain.dev — Your Business Deserves a Better Website" />
        <meta
          property="og:description"
          content="I design and develop beautiful, fast, and user-friendly websites for restaurants, clinics, and growing businesses — turning visitors into potential customers."
        />
      </Helmet>

      <div className="relative z-[1]">
        <Hero />
        <Services />
        <FeaturedProjects />
        <About />
        <Process />
        <Contact />
      </div>
    </>
  )
}
