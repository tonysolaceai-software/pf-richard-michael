import { Header, Footer } from './components/Layout'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { EvaluationLab } from './components/EvaluationLab'
import { ExperienceSection, Expertise } from './components/Experience'
import { Contact, Resume } from './components/Contact'

export default function App() {
  return <>
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <Header />
    <main id="main-content">
      <Hero />
      <Work />
      <EvaluationLab />
      <ExperienceSection />
      <Expertise />
      <Contact />
      <Resume />
    </main>
    <Footer />
  </>
}
