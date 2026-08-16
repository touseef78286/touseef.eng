import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Contact } from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main>
        <Hero
          name="ZENITH"
          headline="SOFTWARE ENGINEER"
          subheadline="I build intelligent systems and automation that turn complex ideas into production-ready software. Specializing in AI infrastructure, multi-agent systems, and scalable backend architectures."
          primaryCtaText="VIEW WORK"
          secondaryCtaText="GET IN TOUCH"
          primaryCtaHref="#work"
          secondaryCtaHref="#contact"
        />

        <About />
        <Work />
        <Contact />
      </main>
    </div>
  )
}

export default App