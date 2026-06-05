import styles from './ZolotoyDemo.module.css';
import { useParams } from 'react-router-dom';
import { ZOLOTOY_DEMO_STEPS } from '@constants/data';
import { ROUTER } from "@utils/router-path";
import DemoPage from '@pages/Demo/DemoPage/DemoPage';

const zolotoyDemoTabs = ZOLOTOY_DEMO_STEPS.map(({ step, title }) => ({
    name: title,
    path: `${ROUTER.DEMO.path}/${ROUTER.DEMO.children.ZOLOTOY_DEMO.path}/${step}`,
}));

const ZolotoyDemo = () => {
    const { step: stepParam } = useParams();
    const stepNumber = Number(stepParam);
    const total = ZOLOTOY_DEMO_STEPS.length;
    const url = `${ROUTER.DEMO.children.ZOLOTOY_DEMO.path}/${ROUTER.DEMO.children.ZOLOTOY_DEMO.children.ZOLOTOY_DEMO_COMPLETED}`;

    const currentStep = ZOLOTOY_DEMO_STEPS.find(
        (item) => item.step === stepNumber,
    );
    const demoColor = '#222d27';

    return (
        <div className={styles.zolotoyDemoLayout}>
            <DemoPage 
                demoTabs={zolotoyDemoTabs} 
                currentStep={currentStep} 
                total={total} url={url} 
                demoColor={demoColor} 
            />
        </div>
    );
};

export default ZolotoyDemo;
