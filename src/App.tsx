import { useMemo } from 'react'
import { loadClinic } from './config/clinic'
import { ClinicContext } from './components/ui'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Areas, Audience, FinalCta, FirstVisit, Gallery, Manifesto, Reviews, Structure, Team } from './components/Sections'
import { Faq, Footer, Location, WhatsAppFab } from './components/Contact'

export default function App() {
  const clinic = useMemo(loadClinic, [])
  return (
    <ClinicContext.Provider value={clinic}>
      <div className="app" data-accent={clinic.accent}>
        <a className="skip" href="#conteudo">Pular para o conteúdo</a>
        <Header />
        <main id="conteudo">
          <Hero />
          <Manifesto />
          <Audience />
          <Areas />
          <FirstVisit />
          <Structure />
          <Team />
          <Gallery />
          <Reviews />
          <Faq />
          <Location />
          <FinalCta />
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
    </ClinicContext.Provider>
  )
}
