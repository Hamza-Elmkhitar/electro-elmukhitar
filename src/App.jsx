import { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OffersBar from './components/OffersBar'
import Services from './components/Services'
import Products from './components/Products'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import Toast from './components/Toast'
import { useReveal, useCounters } from './hooks/useReveal'

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [toast, setToast] = useState(false)

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  const showToast = useCallback(() => {
    setToast(true)
    setTimeout(() => setToast(false), 4000)
  }, [])

  // Scroll reveal — re-observe after every render
  useReveal()
  // Counter animation for WhyUs section
  useCounters()

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <OffersBar />
      <Services />
      <Products />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Contact showToast={showToast} />
      <Footer />
      <WhatsAppFloat />
      <Toast show={toast} />
    </>
  )
}
