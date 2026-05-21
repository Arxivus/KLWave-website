import styles from './MainPage.module.css'
import WhyAreWe from '@components/WhyAreWe/WhyAreWe'
import HeroSection from '@components/HeroSection/HeroSection'

const MainPage = () => {
    return (
        <div className={styles.mainPage}>
            <HeroSection></HeroSection>
            <WhyAreWe></WhyAreWe>
        </div>
    )
}

export default MainPage
