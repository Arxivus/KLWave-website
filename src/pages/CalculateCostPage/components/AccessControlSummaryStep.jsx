import styles from "../CalculateCostPage.module.css";
import { ACCESS_CONTROL_STEPS } from "../briefData";
import { MODEL_IMAGES } from "../utils/iconMaps";
import { formatPrice } from "../utils/formatPrice";
import { ReactComponent as LockSvg } from "@assets/icons/Lock_Little.svg";

const AccessControlSummaryStep = ({ selections, onQuantityChange }) => {
    const modelOpt = ACCESS_CONTROL_STEPS[0].options.find(
        (o) => o.id === selections.ac_model,
    );
    const modelImg = modelOpt ? MODEL_IMAGES[modelOpt.image] : null;

    const quantityLabel =
        selections.ac_quantity_type === "single"
            ? "1 устройство"
            : selections.ac_quantity_type === "exact"
              ? `${selections.ac_quantity} устройств`
              : "Уточняется";

    return (
        <div className={styles.summaryLeft}>
            <p className={styles.acSummaryTitle}>Что вошло в расчет?</p>
            <div className={styles.summaryTable}>
                <div className={styles.summaryRows}>
                    {modelOpt && (
                        <div className={`${styles.summaryRow} ${styles.summaryRowVertical}`}>
                            <div className={styles.acSummaryRowHeader}>
                                <span className={styles.acSummaryCat}>Биометрический модуль</span>
                                <div className={styles.acSummaryRowRight}>
                                    <span className={styles.acSummaryItemLabel}>{modelOpt.title}</span>
                                    {modelOpt.price > 0 && (
                                        <span className={styles.summaryItemPrice}>
                                            ≈ {formatPrice(modelOpt.price)}
                                        </span>
                                    )}
                                    <LockSvg className={styles.acSummaryLockIcon} />
                                </div>
                            </div>
                            {modelImg && (
                                <img
                                    src={modelImg}
                                    alt={modelOpt.title}
                                    className={styles.acSummaryModelImage}
                                />
                            )}
                        </div>
                    )}

                    {selections.ac_quantity_type && (
                        <div className={`${styles.summaryRow} ${styles.summaryRowVertical}`}>
                            <div className={styles.acSummaryRowHeader}>
                                <span className={styles.acSummaryCat}>Количество</span>
                                <div className={styles.acSummaryRowRight}>
                                    <span className={styles.acSummaryItemLabel}>{quantityLabel}</span>
                                    {selections.ac_quantity_type === "exact" && (
                                        <span className={`${styles.listBadge} ${styles.listBadgePrimary}`}>
                                            множитель × {selections.ac_quantity}
                                        </span>
                                    )}
                                </div>
                            </div>
                            {selections.ac_quantity_type === "exact" && onQuantityChange && (
                                <div className={styles.quantityCounter}>
                                    <button
                                        className={styles.counterBtn}
                                        onClick={() =>
                                            onQuantityChange(Math.max(1, selections.ac_quantity - 1))
                                        }
                                        type="button"
                                    >
                                        <svg width="24" height="4" viewBox="0 0 24 4" fill="none">
                                            <rect width="24" height="4" rx="2" fill="#6B6E6E" />
                                        </svg>
                                    </button>
                                    <span className={styles.counterValue}>{selections.ac_quantity}</span>
                                    <button
                                        className={styles.counterBtn}
                                        onClick={() =>
                                            onQuantityChange(Math.min(100, selections.ac_quantity + 1))
                                        }
                                        type="button"
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <rect x="0" y="10" width="24" height="4" rx="2" fill="#6B6E6E" />
                                            <rect x="10" y="0" width="4" height="24" rx="2" fill="#6B6E6E" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AccessControlSummaryStep;
