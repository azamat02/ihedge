import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import AlphaVaultText from './components/AlphaVaultText'
import AlphaVaultInfo from './components/AlphaVaultInfo'
import AlphaVaultCards from './components/AlphaVaultCards'
import HowItWorks from './components/HowItWorks'
import DeFiCeFi from './components/DeFiCeFi'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#F3F5FA]">
      <div className="max-w-[1920px] mx-auto px-[20px]">
        <Header />
        <Hero />
        <Features />
        <AlphaVaultText />
        <AlphaVaultInfo />
        <AlphaVaultCards />
        <HowItWorks />
        <DeFiCeFi />
        <FAQ />
        <FinalCTA />
        <Footer />
      </div>
    </div>
  )
}

export default App