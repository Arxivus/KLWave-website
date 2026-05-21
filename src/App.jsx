import './App.css'
import WhyAreWe from './components/WhyAreWe/WhyAreWe'
import HeroSection from '@components/HeroSection/HeroSection'
import Layout from './components/Layout/Layout'
import CompanyCasesSection from '@components/CompanyCasesSection/CompanyCasesSection'
import ListServicesPage from "@pages/ListServicesPage/ListServicesPage";
import BiometricModulesPage from "@pages/cases/BiometricModulesPage/BiometricModulesPage";

function App() {

  return (
      <Layout>
        {/* <HeroSection></HeroSection>
        <WhyAreWe></WhyAreWe>
        <CompanyCasesSection></CompanyCasesSection>
        <ListServicesPage /> */}
        <BiometricModulesPage />
      </Layout>
  )
}

export default App
