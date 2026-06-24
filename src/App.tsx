import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HomePage } from '@/pages/Home'

export const App = () => (
  <div className="min-h-screen">
    <Navbar />
    <HomePage />
    <Footer />
  </div>
)
