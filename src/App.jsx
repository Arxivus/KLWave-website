import './App.css'
import WhyAreWe from './components/WhyAreWe/WhyAreWe'
import HeroSection from '@components/HeroSection/HeroSection'
import Layout from './components/Layout/Layout'
import CompanyCasesSection from '@components/CompanyCasesSection/CompanyCasesSection'
import AboutCompanyPage from '@pages/AboutCompanyPage/AboutCompanyPage'
import ContactsPage from '@pages/ContactsPage/ContactsPage'

function App() {

  return (
      <Layout>
        <HeroSection></HeroSection>
        <WhyAreWe></WhyAreWe>
        <CompanyCasesSection></CompanyCasesSection>

        {/* <AboutCompanyPage></AboutCompanyPage> */}
        <ContactsPage></ContactsPage>
      </Layout>
  )
}

export default App
