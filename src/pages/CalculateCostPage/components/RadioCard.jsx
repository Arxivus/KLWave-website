import styles from "../CalculateCostPage.module.css";
import { OPTION_ICONS } from "../utils/iconMaps";
import { formatPrice } from "../utils/formatPrice";
import { ReactComponent as LockSvg } from "@assets/icons/Lock_Little.svg";
import { ReactComponent as InfoSvg } from "@assets/icons/Info.svg";

const RadioCard = ({ option, selected, onChange, showHint, tall }) => {
    const isIncluded = option.included;
    const isSelected = selected === option.id;
    const Icon = option.icon ? OPTION_ICONS[option.icon] : null;

    return (
        <div className={styles.cardWrapper}>
            <button
                className={`${styles.optionCard} ${tall ? styles.optionCardTall : ""} ${isSelected ? styles.optionCardSelected : ""} ${isIncluded ? styles.optionCardIncluded : ""}`}
                onClick={() => !isIncluded && onChange(option.id)}
                type="button"
            >
                <div className={styles.cardControl}>
                    {isIncluded ? (
                        <div className={styles.cardLockBox}>
                            <LockSvg className={styles.lockIcon} />
                        </div>
                    ) : (
                        <div
                            className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                        >
                            {isSelected && <div className={styles.radioInner} />}
                        </div>
                    )}
                </div>
                <div className={styles.cardTopRow}>
                    {Icon && (
                        <div className={styles.cardIcon}>
                            {option.iconW != null ? (
                                <Icon width={option.iconW} height={option.iconH} />
                            ) : (
                                <Icon />
                            )}
                        </div>
                    )}
                    <div className={styles.cardTexts}>
                        <span className={styles.cardTitle}>{option.title}</span>
                        {option.description && (
                            <span className={styles.cardDesc}>{option.description}</span>
                        )}
                    </div>
                </div>
                {isIncluded && (
                    <div className={styles.includedBadge}>Уже включено</div>
                )}
                {isSelected && option.price != null && option.price > 0 && (
                    <div className={styles.priceBadge}>
                        + {formatPrice(option.price)}
                    </div>
                )}
            </button>
            {showHint && option.hint && (
                <div className={styles.hintBar}>
                    <InfoSvg className={styles.infoIcon} />
                    Подходящий формат:&nbsp;
                    <span className={styles.hintLink}>{option.hint}</span>
                </div>
            )}
        </div>
    );
};

export default RadioCard;
