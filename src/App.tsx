import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ActivitiesSection } from '@/components/sections/ActivitiesSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { PartnershipsSection } from '@/components/sections/PartnershipsSection'
import { PathwaySection } from '@/components/sections/PathwaySection'
import { CalendarSection } from '@/components/sections/CalendarSection'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <HeroSection />
        <PathwaySection />
        <ActivitiesSection />
        <CalendarSection />
        <PartnershipsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
