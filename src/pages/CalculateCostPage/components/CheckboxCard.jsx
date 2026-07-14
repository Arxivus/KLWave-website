import styles from "../CalculateCostPage.module.css";
import { OPTION_ICONS } from "../utils/iconMaps";
import { formatPrice } from "../utils/formatPrice";
import { ReactComponent as LockSvg } from "@assets/icons/Lock_Little.svg";
import { ReactComponent as CheckBigIcon } from "@assets/icons/Check_Big.svg";

const CheckboxCard = ({ option, selected, onChange, tall }) => {
    const isIncluded = option.included;
    const isSelected = isIncluded || selected.includes(option.id);
    const Icon = option.icon ? OPTION_ICONS[option.icon] : null;

    return (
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
                        className={`${styles.checkSquare} ${isSelected ? styles.checkSquareActive : ""}`}
                    >
                        {isSelected && <CheckBigIcon width={15} height={10} />}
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
            {isSelected && !isIncluded && option.price != null && option.price > 0 && (
                <div className={styles.priceBadge}>
                    + {formatPrice(option.price)}
                </div>
            )}
        </button>
    );
};

export default CheckboxCard;
