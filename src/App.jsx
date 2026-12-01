import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Differentiators from './components/Differentiators.jsx'
import Services from './components/Services.jsx'
import Technology from './components/Technology.jsx'
import Team from './components/Team.jsx'
import Partner from './components/Partner.jsx'
import Facility from './components/Facility.jsx'
import History from './components/History.jsx'
import Testimonials from './components/Testimonials.jsx'
import Blog from './components/Blog.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'

export default function App() {
  return (
    <div className="font-body text-ink">
      <Header />
      <main>
        <Hero />
        <Differentiators />
        <Services />
        <Technology />
        <Team />
        <Partner />
        <Facility />
        <History />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
