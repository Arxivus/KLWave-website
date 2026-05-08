import styles from './HeroSection.module.css'
import { ReactComponent as MainImg } from '@assets/images/main-img.svg'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'

const HeroSection = () => {

    return (
        <div className={styles.heroBlock}>
            <div className={styles.heroContent}>
                <h2>Автоматизация, которая приносит результат</h2>
                <p className={styles.heroText}>Строительство, логистика, вендинг, строительство. Находим болевые точки, автоматизируем процессы и экономим деньги</p>
                <div className={styles.heroBtns}>
                    <ButtonComponent isSecondStyleUsed='true'>Перейти к услугам</ButtonComponent>
                    <ButtonComponent>Подробнее о нас</ButtonComponent>
                </div>
            </div>
            <MainImg></MainImg>
        </div>
    )
}


export default HeroSection