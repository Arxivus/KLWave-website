import styles from "../CalculateCostPage.module.css";

const Stepper = ({ current, total }) => (
    <div className={styles.stepper}>
        {Array.from({ length: total }, (_, i) => {
            const n = i + 1;
            const done = n < current;
            const active = n === current;
            return (
                <div key={n} className={styles.stepperItem}>
                    {i > 0 && (
                        <div
                            className={`${styles.stepperLine} ${done || active ? styles.stepperLineDone : ""}`}
                        />
                    )}
                    <div
                        className={`${styles.stepperDot} ${done || active ? styles.stepperDotActive : ""}`}
                    >
                        {n}
                    </div>
                </div>
            );
        })}
    </div>
);

export default Stepper;
