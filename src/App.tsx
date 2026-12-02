import { useEffect, useMemo } from 'react'
import { fullName, loadClinic } from './config/clinic'
import { ClinicContext } from './components/ui'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Areas, Audience, FinalCta, FirstVisit, Gallery, Manifesto, Reviews, Team } from './components/Sections'
import { Faq, Footer, Location, WhatsAppFab } from './components/Contact'
import { Consent } from './components/Consent'
import { StructuredData } from './components/StructuredData'
import { DemoNotice, PortfolioBar } from './components/Portfolio'
import { Generator } from './components/Generator'

const isGenerator = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('gerar')

export default function App() {
  const clinic = useMemo(loadClinic, [])
  useEffect(() => {
    document.title = isGenerator ? 'Gerar prévia · Kyberno Atelier' : `${fullName(clinic)} · ${clinic.city}`
  }, [clinic])
  if (isGenerator) return <Generator />
  return (
    <ClinicContext.Provider value={clinic}>
      <div className="app" data-accent={clinic.accent}>
        <a className="skip" href="#conteudo">Pular para o conteúdo</a>
        <PortfolioBar />
        <Header />
        <main id="conteudo">
          <Hero />
          <Manifesto />
          <Audience />
          <Areas />
          <FirstVisit />
          <Team />
          <Gallery />
          <Reviews />
          <Faq />
          <Location />
          <FinalCta />
        </main>
        <Footer />
        <WhatsAppFab />
        <Consent />
        {clinic.mode === 'live' && <StructuredData />}
        <DemoNotice />
      </div>
    </ClinicContext.Provider>
  )
}
