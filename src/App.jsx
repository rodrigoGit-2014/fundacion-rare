import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import HowItWorks from './sections/HowItWorks'
import TrustPillars from './sections/TrustPillars'
import MedicalValidation from './sections/MedicalValidation'
import DonationTraceability from './sections/DonationTraceability'
import FeaturedCampaigns from './sections/FeaturedCampaigns'
import Testimonials from './sections/Testimonials'
import ImpactMetrics from './sections/ImpactMetrics'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <TrustPillars />
      <MedicalValidation />
      <DonationTraceability />
      <FeaturedCampaigns />
      <Testimonials />
      <ImpactMetrics />
      <FinalCTA />
      <Footer />
    </main>
  )
}
