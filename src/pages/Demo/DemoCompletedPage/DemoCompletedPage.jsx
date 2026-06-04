import styles from './DemoCompletedPage.module.css';
import NavigateDemo from '@components/NavigateDemo/NavigateDemo';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

const DemoCompletedPage = ({step, previousStep, tabsNames}) => {
    const navigate = useNavigate();

    const handleClick = ({url}) => {
        navigate(`/${url}`);
    };

    return (
        <div className={styles.logisticsDemoSection}>
            <div className={styles.leftHeader}>
                <div className={styles.wizardStep}>
                    <h1 className={styles.demoTitle}>
                        Демо мини-приложения{' '}
                        <span className={styles.highlight}>
                            шаг {step} из {step}
                        </span>
                    </h1>
                    <p className={styles.textMessage}>
                        Для передвижения по разделам используйте кнопки,
                        расположенные ниже
                    </p>
                </div>
                <NavigateDemo tabs={tabsNames} />
            </div>
            <div className={styles.rightHeader}>
                <h3 className={styles.stepTitle}>Демо завершено</h3>
                <p className={styles.textMessage}>Вы успешно прошли интерактивный обзор!</p>
            </div>
            <div className={styles.demoField}>
                <div className={styles.imageWrapper}>
                    <img
                        src={previousStep.screenImage}
                        alt="Визуализация текущего шага"
                    />
                </div>
                <div className={styles.blurOverlay}>
                    <ButtonComponent
                        size='md'
                        onClick={() => handleClick({url: `${ROUTER.DEMO.path}/${ROUTER.DEMO.children.LOGISTIC_DEMO.path}/1`})}
                    >
                        Пройти демо заново
                    </ButtonComponent>
                </div>
            </div>
            <div className={styles.hotspots}>
                <ButtonComponent
                    size='md'
                    isSecondStyleUsed
                    onClick={() => handleClick({url: `${ROUTER.INDEX.children.CALCULATE_COST}`})}
                >
                    Рассчитать стоимость
                </ButtonComponent>
                <div 
                    className={styles.btnServices}
                    onClick={() => handleClick({url: `${ROUTER.INDEX.children.SERVICES}`})}
                >Смотреть другие услуги</div>
            </div>
        </div>
    );
};

export default DemoCompletedPage;
