import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Projects from '../components/sections/Projects'
import Services from '../components/sections/Services'
import Skills from '../components/sections/Skills'
import Contact from '../components/sections/Contact'
import Journey from '../components/sections/Journey'
import Metrics from '../components/sections/Metrics'
import Marquee from '../components/ui/Marquee'
import { RequestCvModal } from '../components/ui/RequestCv'
import { HOME } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'

const Home = () => {
  usePageMeta(HOME)
  const { hash } = useLocation()
  const [cvOpen, setCvOpen] = useState(false)
  const openCv = useCallback(() => setCvOpen(true), [])
  const closeCv = useCallback(() => setCvOpen(false), [])

  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    const scroll = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    const t = setTimeout(scroll, 120)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero onRequestCv={openCv} />
      <Marquee />
      <About />
      <Metrics />
      <Journey />
      <Projects />
      <Services />
      <Skills />
      <Contact onRequestCv={openCv} />
      {cvOpen && <RequestCvModal onClose={closeCv} />}
    </>
  )
}

export default Home
