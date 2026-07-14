import styles from "../CalculateCostPage.module.css";
import { ReactComponent as InfoSvg } from "@assets/icons/Info.svg";

const QuantityOptionCard = ({ option, selected, onChange, quantity, onQuantityChange }) => {
    const isSelected = selected === option.id;
    return (
        <div className={styles.cardWrapper}>
            <div
                className={`${styles.optionCard} ${option.hasCounter ? styles.optionCardWithCounter : styles.optionCardAuto} ${isSelected ? styles.optionCardSelected : ""}`}
                onClick={() => onChange(option.id)}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") && onChange(option.id)
                }
            >
                <div className={styles.cardTopRow}>
                    <div className={styles.cardTexts}>
                        <span className={styles.cardTitle}>{option.title}</span>
                        {option.description && (
                            <span className={styles.cardDesc}>{option.description}</span>
                        )}
                    </div>
                    <div className={styles.cardControl}>
                        <div
                            className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                        >
                            {isSelected && <div className={styles.radioInner} />}
                        </div>
                    </div>
                </div>
                {option.hasCounter && (
                    <div
                        className={`${styles.quantityCounter} ${styles.quantityCounterCard}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className={styles.counterBtn}
                            onClick={(e) => {
                                e.stopPropagation();
                                onQuantityChange(Math.max(1, quantity - 1));
                            }}
                            type="button"
                        >
                            <svg width="24" height="4" viewBox="0 0 24 4" fill="none">
                                <rect width="24" height="4" rx="2" fill="#6B6E6E" />
                            </svg>
                        </button>
                        <span className={styles.counterValue}>{quantity}</span>
                        <button
                            className={styles.counterBtn}
                            onClick={(e) => {
                                e.stopPropagation();
                                onQuantityChange(Math.min(100, quantity + 1));
                            }}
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
            {isSelected && option.hint && (
                <div className={styles.hintBar}>
                    <InfoSvg className={styles.infoIcon} />
                    {typeof option.hint === "string" ? (
                        option.hint
                    ) : (
                        <>
                            {option.hint.prefix}
                            <span className={styles.hintLink}>{option.hint.highlighted}</span>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default QuantityOptionCard;
