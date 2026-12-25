import Hero from './Hero'
import CreatorsCarousel from './CreatorsCarousel'
import ThemeShowcase from './ThemeShowcase'
import AIAssistant from './AIAssistant'
import FeaturesGrid from './FeaturesGrid'
import Pricing from './Pricing'
import Testimonials from './Testimonials'
import Comparison from './Comparison'
import FAQ from './FAQ'
import ScrollReveal from './ScrollReveal'

const LandingPage = () => {
  return (
    <div className="pt-16">
      <Hero />
      <ScrollReveal><CreatorsCarousel /></ScrollReveal>
      <ThemeShowcase />
      <AIAssistant />
      <ScrollReveal><FeaturesGrid /></ScrollReveal>
      <ScrollReveal><Pricing /></ScrollReveal>
      <ScrollReveal><Testimonials /></ScrollReveal>
      <ScrollReveal><Comparison /></ScrollReveal>
      <ScrollReveal><FAQ /></ScrollReveal>
    </div>
  )
}

export default LandingPage
