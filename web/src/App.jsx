import { useState, useEffect } from 'react'
import { I18nextProvider } from 'react-i18next'
import i18n from './i18n'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Portfolio from './sections/Portfolio'
import Services from './sections/Services'
import Contact from './sections/Contact'
import Footer from './components/Footer'

export default function App() {
  const [dir, setDir] = useState(i18n.language === 'ar' ? 'rtl' : 'ltr')

  useEffect(() => {
    const handleLanguageChange = (lng) => {
      const newDir = lng === 'ar' ? 'rtl' : 'ltr'
      setDir(newDir)
      document.documentElement.setAttribute('dir', newDir)
      document.documentElement.setAttribute('lang', lng)
      document.body.style.fontFamily =
        lng === 'ar' ? "var(--font-ar)" : "var(--font-en)"
    }
    i18n.on('languageChanged', handleLanguageChange)
    handleLanguageChange(i18n.language)
    return () => i18n.off('languageChanged', handleLanguageChange)
  }, [])

  return (
    <I18nextProvider i18n={i18n}>
      <div dir={dir} style={{ minHeight: '100vh' }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Portfolio />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </I18nextProvider>
  )
}