import styles from './ZolotoyDemoCompleted.module.css';
import DemoCompletedPage from '@pages/Demo/DemoCompletedPage/DemoCompletedPage';
import { ZOLOTOY_DEMO_STEPS } from '@constants/data';
import { ROUTER } from "@utils/router-path";

const ZolotoyDemoCompleted = () => {

    const total = ZOLOTOY_DEMO_STEPS.length;
    const previousStep = ZOLOTOY_DEMO_STEPS.find(
        (item) => item.step === total,
    );
    const tabsNames = ZOLOTOY_DEMO_STEPS.map(tab => ({
        name: tab.title
    }));
    const demoAgainURL = `${ROUTER.DEMO.path}/${ROUTER.DEMO.children.ZOLOTOY_DEMO.path}/1`;

    return (
        <div className={styles.zolotoyDemoCompletedLayout}>
            <DemoCompletedPage step={total} previousStep={previousStep} tabsNames={tabsNames} demoAgainURL={demoAgainURL} />
        </div>
    )
}
export default ZolotoyDemoCompleted