import styles from './LogisticsDemoPage.module.css';
import NavigateDemo from '@components/NavigateDemo/NavigateDemo';
import { useParams, Navigate } from 'react-router-dom';
import { LOGISTICS_DEMO_STEPS } from '@constants/data';
import { ROUTER } from "@utils/router-path";
import { useState, useEffect } from 'react';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import { useNavigate } from "react-router";

import { ReactComponent as PowerIcon } from "@assets/icons/Power.svg";
import { ReactComponent as ArrowRightIcon } from "@assets/icons/ArrowRight.svg";

const logisticsDemoTabs = LOGISTICS_DEMO_STEPS.map(({ step, title }) => ({
    name: title,
    path: `${ROUTER.DEMO.path}/${ROUTER.DEMO.children.LOGISTIC_DEMO.path}/${step}`,
}));

const LogisticsDemoPage = () => {
    const navigate = useNavigate();
    const { step: stepParam } = useParams();
    const stepNumber = Number(stepParam);
    const total = LOGISTICS_DEMO_STEPS.length;

    const currentStep = LOGISTICS_DEMO_STEPS.find(
        (item) => item.step === stepNumber,
    );

    const [activeHotspot, setActiveHotspot] = useState(null);
    useEffect(() => {
        setActiveHotspot(null);
    }, [currentStep]);

    const handleCompleteDemo = () => {
        navigate(
            `/${ROUTER.DEMO.path}/${
                ROUTER.DEMO.children.LOGISTIC_DEMO.path
            }/${
                ROUTER.DEMO.children.LOGISTIC_DEMO.children.LOGISTIC_DEMO_COMPLETED
            }`
        );
    };

    return (
        <div className={styles.logisticsDemoSection}>
            <div className={styles.leftHeader}>
                <div className={styles.wizardStep}>
                    <h1 className={styles.demoTitle}>
                        Демо мини-приложения{' '}
                        <span className={styles.highlight}>
                            шаг {currentStep.step} из {total}
                        </span>
                    </h1>
                    <p className={styles.textMessage}>
                        Для передвижения по разделам используйте кнопки,
                        расположенные ниже
                    </p>
                </div>
                <NavigateDemo tabs={logisticsDemoTabs} />
            </div>
            <div className={styles.rightHeader}>
                <h3 className={styles.stepTitle}>{currentStep.title}</h3>
                <p className={styles.textMessage}>{currentStep.description}</p>
            </div>
            <div className={styles.demoField}>
                <div className={styles.imageWrapper}>
                    <img
                        src={currentStep.screenImage}
                        alt="Визуализация текущего шага"
                    />

                    {currentStep.hotspots.map((hotspot) => (
                        <div
                            key={hotspot.id}
                            className={`${styles.point} ${activeHotspot === hotspot.id ? styles.activePoint : ''}`}
                            style={{
                                left: `${hotspot.x}%`,
                                top: `${hotspot.y}%`,
                            }}
                        >
                            {hotspot.id}
                        </div>
                    ))}
                </div>
            </div>
            <div className={styles.hotspots}>
                {currentStep.hotspots.map((hotspot) => (
                    <div
                        key={hotspot.id}
                        className={`${styles.hotspotItem} ${activeHotspot === hotspot.id ? styles.active : ''}`}
                        onClick={() => setActiveHotspot(hotspot.id)}
                    >
                        <div className={styles.hotspotMarker}>
                            <div className={styles.numberHotspot}>{hotspot.id}</div>
                            <h3 className={styles.titleHotspot}>{hotspot.label}</h3>
                        </div>
                        <p className={styles.hintHotspot}>{hotspot.hint}</p>
                    </div>
                ))}
            </div>
            {currentStep.step !== total ? (
                <ButtonComponent
                    arrowOrientation='right'
                    icon={<PowerIcon />}
                    size='sm'
                    onClick={handleCompleteDemo}
                >
                    Завершить демо
                </ButtonComponent>
            ) : (
                <div className={styles.completedContainer}>
                    <p>Демо завершено</p>
                    <ButtonComponent
                        arrowOrientation='right'
                        icon={<ArrowRightIcon />}
                        size='sm'
                        isSecondStyleUsed
                        onClick={handleCompleteDemo}
                    >
                        Продолжить
                    </ButtonComponent>
                </div>
            )}
        </div>
    );
};

export default LogisticsDemoPage;
