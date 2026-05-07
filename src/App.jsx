import './App.css'
import WhyAreWe from './components/WhyAreWe/WhyAreWe'
import HeroSection from '@components/HeroSection/HeroSection'
import Layout from './components/Layout/Layout'

function App() {

  return (
      <Layout>
        <HeroSection></HeroSection>
        <WhyAreWe></WhyAreWe>
      </Layout>
  )
}

export default App
