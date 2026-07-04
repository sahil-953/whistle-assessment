import HappySmilers from './components/HappySmilers.jsx'
import FaqAccordion from './components/FaqAccordion.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import ProductSection from './components/ProductSection.jsx'
import Hero from './components/Hero.jsx'
import PricingStrip from './components/PricingStrip.jsx'
import WhyWhistle from './components/WhyWhistle.jsx'

export default function App() {
  return (
    <main>
      <Navbar />
      <PricingStrip />
      <Hero />
      <HappySmilers />
      <ProductSection />
      <WhyWhistle />
      <FaqAccordion />
      <Footer/>
    </main>
  )
}
