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
import Navbar from './Navbar'
import Footer from './Footer'
import SmoothScroll from './SmoothScroll'

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-primary landing-page">
            <SmoothScroll />
            <Navbar />
            <main className="pt-16">
                <Hero />
                <ScrollReveal><CreatorsCarousel /></ScrollReveal>
                <ThemeShowcase />
                <AIAssistant />
                <ScrollReveal><FeaturesGrid /></ScrollReveal>
                <ScrollReveal><Pricing /></ScrollReveal>
                <ScrollReveal><Testimonials /></ScrollReveal>
                <ScrollReveal><Comparison /></ScrollReveal>
                <ScrollReveal><FAQ /></ScrollReveal>
            </main>
            <Footer />
        </div>
    )
}

export default LandingPage
