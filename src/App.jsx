import './App.css'
import WhyAreWe from './components/WhyAreWe/WhyAreWe'
import HeroSection from '@components/HeroSection/HeroSection'
import Layout from './components/Layout/Layout'
import CompanyCasesSection from '@components/CompanyCasesSection/CompanyCasesSection'

function App() {

  return (
      <Layout>
        <HeroSection></HeroSection>
        <WhyAreWe></WhyAreWe>
        <CompanyCasesSection></CompanyCasesSection>
      </Layout>
  )
}

export default App
