import styles from './HeroSection.module.css'
import mainImg from '@assets/images/main-img.svg'

const HeroSection = () => {

    return (
        <div className={styles.heroBlock}>
            <div className={styles.heroContent}>
                <h2>Автоматизация, которая приносит результат</h2>
                <p>Строительство, логистика, вендинг, строительство. Находим болевые точки, автоматизируем процессы и экономим деньги</p>
                <div className={styles.heroBtns}>
                    <button>Перейти к услугам</button>
                    <button>Подробнее о нас</button>
                </div>
            </div>
            <img
                className={styles.heroImage}
                src={mainImg}
                alt=""
            />
        </div>
    )
}


export default HeroSection