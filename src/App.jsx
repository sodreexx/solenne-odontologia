import { Fragment } from 'react'
import useAnimation from './lib/useAnimation'
import { initGlobal } from './animations/global'
import MobileNav from './components/MobileNav'
import Header from './components/Header'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import Services from './components/Services'
import Parceiros from './components/Parceiros'
import Clinica from './components/Clinica'
import PortfolioGallery from './components/PortfolioGallery'
import BeforeAfter from './components/BeforeAfter'
import PortfolioWall from './components/PortfolioWall'
import Diferenciais from './components/Diferenciais'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/global.css'

function Divider({ light = false }) {
  return <div className={light ? 'section-divider section-divider--light' : 'section-divider'} />
}

export default function App() {
  // O useEffect do pai roda DEPOIS dos filhos: todas as seções já estão no DOM
  useAnimation(initGlobal)

  return (
    <Fragment>
      <Preloader />
      <MobileNav />
      <Header />
      <Hero />
      <Divider />
      <Services />
      <Divider light />
      <Parceiros />
      <Divider />
      <Clinica />
      <Divider />
      <PortfolioGallery />
      <Divider />
      <BeforeAfter />
      <Divider />
      <PortfolioWall />
      <Divider />
      <Diferenciais />
      <Divider light />
      <Contact />
      <Footer />
    </Fragment>
  )
}
