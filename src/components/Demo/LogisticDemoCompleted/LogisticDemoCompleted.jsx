import styles from './LogisticDemoCompleted.module.css';
import DemoCompletedPage from '@pages/Demo/DemoCompletedPage/DemoCompletedPage';
import { LOGISTICS_DEMO_STEPS } from '@constants/data';
import { ROUTER } from "@utils/router-path";

const LogisticDemoCompleted = () => {

    const total = LOGISTICS_DEMO_STEPS.length;
    const previousStep = LOGISTICS_DEMO_STEPS.find(
        (item) => item.step === total,
    );
    const tabsNames = LOGISTICS_DEMO_STEPS.map(tab => ({
        name: tab.title
    }));
    const demoAgainURL = `${ROUTER.DEMO.path}/${ROUTER.DEMO.children.LOGISTIC_DEMO.path}/1`;

    return (
        <div className={styles.logisticDemoCompletedLayout}>
            <DemoCompletedPage step={total} previousStep={previousStep} tabsNames={tabsNames} demoAgainURL={demoAgainURL} />
        </div>
    )
}
export default LogisticDemoCompleted