import styles from './MainPage.module.css';
import WhyAreWe from '@components/WhyAreWe/WhyAreWe';
import HeroSection from '@components/HeroSection/HeroSection';
import CompanyCasesSection from '@components/CompanyCasesSection/CompanyCasesSection';
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import ConsultationForm from '@components/ConsultationForm/ConsultationForm'
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

const MainPage = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.mainPage}>
            <div className={styles.advantagesSection}>
                <HeroSection />
                <WhyAreWe />
            </div>
            <CompanyCasesSection />
            <div className={`${styles.services}`}>
                <h3 className={styles.servicesTitle}>Наши услуги</h3>
                <p className={`${styles.textServices} ${styles.textBold}  ${styles.textGray}`}>В этом разделе вы сможете ознакомиться со всем списком услуг, 
                    которые мы предоставляем. А также рассчитать примерную стоимость решения конкретно под ваши задачи</p>
                <ButtonComponent
                    isContentCentered={true}
                    size='sm'
                    onClick={() => navigate(`/${ROUTER.INDEX.children.SERVICES}`)}
                >
                    Перейти к списку услуг
                </ButtonComponent>
            </div>
            <ConsultationForm />
        </div>
    )
}

export default MainPage
