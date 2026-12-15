import { MotionConfig } from 'framer-motion'
import { AboutSection } from './components/AboutSection'
import { AmbientBackground } from './components/AmbientBackground'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactSection } from './components/ContactSection'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        <AmbientBackground />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
