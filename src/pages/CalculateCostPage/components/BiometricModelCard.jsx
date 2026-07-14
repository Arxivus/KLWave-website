import styles from "../CalculateCostPage.module.css";
import { MODEL_IMAGES } from "../utils/iconMaps";
import { formatPrice } from "../utils/formatPrice";

const BiometricModelCard = ({ option, selected, onChange }) => {
    const isSelected = selected === option.id;
    const img = MODEL_IMAGES[option.image];
    return (
        <button
            className={`${styles.biometricCard} ${isSelected ? styles.biometricCardSelected : ""}`}
            onClick={() => onChange(option.id)}
            type="button"
        >
            {img && (
                <img
                    src={img}
                    alt={option.title}
                    className={styles.biometricCardImage}
                />
            )}
            <div className={styles.biometricCardTexts}>
                <span className={styles.biometricCardTitle}>{option.title}</span>
                <span className={styles.biometricCardDesc}>{option.description}</span>
            </div>
            <div className={styles.biometricCardRight}>
                <span className={`${styles.listBadge} ${styles.listBadgePrimary}`}>
                    от {formatPrice(option.price)} за устройство
                </span>
                <div
                    className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                >
                    {isSelected && <div className={styles.radioInner} />}
                </div>
            </div>
        </button>
    );
};

export default BiometricModelCard;
