import styles from './HeroSection.module.css'
import { ReactComponent as MainImg } from '@assets/images/main-img.svg'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

const HeroSection = () => {
    const navigate = useNavigate();

    const handleClick = (url) => {
        return () => {
            navigate(`/${url}`);
        };
    };

    return (
        <div className={styles.heroBlock}>
            <div className={styles.heroContent}>
                <h2>Автоматизация, которая приносит результат</h2>
                <p className={styles.heroText}>Строительство, логистика, вендинг, строительство. Находим болевые точки, автоматизируем процессы и экономим деньги</p>
                <div className={styles.heroBtns}>
                    <ButtonComponent
                        size='sm' 
                        isSecondStyleUsed='true'
                        onClick={handleClick(ROUTER.INDEX.children.CASES)}
                    >Перейти к услугам</ButtonComponent>
                    <ButtonComponent 
                        onClick={handleClick(ROUTER.INDEX.children.ABOUT_COMPANY)}
                        size='sm' 
                    >
                        Подробнее о нас
                    </ButtonComponent>
                </div>
            </div>
            <MainImg></MainImg>
        </div>
    )
}


export default HeroSection