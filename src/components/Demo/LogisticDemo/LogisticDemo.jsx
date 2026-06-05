import styles from './LogisticDemo.module.css';
import { useParams } from 'react-router-dom';
import { LOGISTICS_DEMO_STEPS } from '@constants/data';
import { ROUTER } from "@utils/router-path";
import DemoPage from '@pages/Demo/DemoPage/DemoPage';

const logisticsDemoTabs = LOGISTICS_DEMO_STEPS.map(({ step, title }) => ({
    name: title,
    path: `${ROUTER.DEMO.path}/${ROUTER.DEMO.children.LOGISTIC_DEMO.path}/${step}`,
}));

const LogisticDemo = () => {
    const { step: stepParam } = useParams();
    const stepNumber = Number(stepParam);
    const total = LOGISTICS_DEMO_STEPS.length;
    const url = `${ROUTER.DEMO.children.LOGISTIC_DEMO.path}/${ROUTER.DEMO.children.LOGISTIC_DEMO.children.LOGISTIC_DEMO_COMPLETED}`;

    const currentStep = LOGISTICS_DEMO_STEPS.find(
        (item) => item.step === stepNumber,
    );
    const demoColor = '#12192A';

    return (
        <div className={styles.logisticDemoLayout}>
            <DemoPage 
                demoTabs={logisticsDemoTabs} 
                currentStep={currentStep} 
                total={total} url={url} 
                demoColor={demoColor} 
            />
        </div>
    );
};

export default LogisticDemo;
