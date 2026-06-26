import styles from './ListServicesPage.module.css';
import { useNavigate } from "react-router-dom";
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import ConsultationForm from '@components/ConsultationForm/ConsultationForm';
import { ROUTER } from "@utils/router-path";

import { ReactComponent as ChartBarVertical } from '@assets/icons/Chart_Bar_Vertical.svg';
import { ReactComponent as Devices } from '@assets/icons/Devices.svg';
import { ReactComponent as UserCardID } from '@assets/icons/User_Card_ID.svg';

const ListServicesPage = () => {
    const navigate = useNavigate();

    const goToCalculator = (service) => {
        navigate(`/${ROUTER.INDEX.children.CALCULATE_COST}?service=${service}`);
    };

    return (
        <div className={styles.servicesBlock}>
            <div className={styles.servicesHero}>
                <h2>Услуги KLWave</h2>
                <p className={`${styles.servicesText} ${styles.servicesText1}`}>Разрабатываем решения, которые помогают бизнесу меньше работать вручную, быстрее обрабатывать заявки и контролировать важные процессы.</p>
                <p className={`${styles.servicesText} ${styles.servicesText2}`}>Выберите направление или рассчитайте примерную стоимость проекта.</p>
            </div>
            <ul className={`${styles.serviceCards}`}>
                <li className={`${styles.serviceCard}`}>
                    <div className={styles.cardIconContainer}>
                        <ChartBarVertical className={styles.cardIcon} />
                    </div>
                    <div className={styles.cardContent}>
                        <h3>KLWave Аналитика</h3>
                        <p>Аудит отделов компании, аналитика процессов, поиск болевых точек, внедрение решений</p>
                    </div>
                    <ButtonComponent 
                        arrowOrientation="right"
                        isContentCentered={true}
                        onClick={() => goToCalculator("analytics")}
                    >
                        Рассчитать стоимость
                    </ButtonComponent>
                </li>
                <li className={`${styles.serviceCard}`}>
                    <div className={styles.cardIconContainer}>
                        <Devices className={styles.cardIcon} />
                    </div>
                    <div className={styles.cardContent}>
                        <h3>Мини-приложение</h3>
                        <p>Мини-приложение для мессенджеров. Быстрый запуск для удобной работы с заявками</p>
                    </div>
                    <ButtonComponent 
                        arrowOrientation="right"
                        isContentCentered={true}
                        onClick={() => goToCalculator("miniapp")}
                    >
                        Рассчитать стоимость
                    </ButtonComponent>
                </li>
                <li className={`${styles.serviceCard}`}>
                    <div className={styles.cardIconContainer}>
                        <UserCardID className={styles.cardIcon} />
                    </div>
                    <div className={styles.cardContent}>
                        <h3>Биометрические модули</h3>
                        <p>Помогают компаниям проверять, кто входит в помещение, садится за руль или получает доступ к рабочим программам</p>
                    </div>
                    <ButtonComponent 
                        arrowOrientation="right"
                        isContentCentered={true}
                        onClick={() => goToCalculator("biometrics")}
                    >
                        Рассчитать стоимость
                    </ButtonComponent>
                </li>
            </ul>
            <div className={styles.workProcess}>
                <h3 className={styles.workProcessTitle}>Что входит в работу</h3>
                <p className={styles.workProcessDescription}>Каждый проект начинается с изучения задачи. Команда KLWave разбирается, как сейчас устроен процесс, где теряются деньги, 
                    время или заявки, какие данные нужно собрать и какой результат должен получить бизнес.</p>
            </div>
            <ConsultationForm />
        </div>
    )
}


export default ListServicesPage