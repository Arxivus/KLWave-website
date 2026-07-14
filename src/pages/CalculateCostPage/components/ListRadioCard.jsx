import styles from "../CalculateCostPage.module.css";
import { OPTION_ICONS } from "../utils/iconMaps";

const ListRadioCard = ({ option, selected, onChange }) => {
    const isSelected = selected === option.id;
    const Icon = option.icon ? OPTION_ICONS[option.icon] : null;
    return (
        <button
            className={`${styles.listCard} ${isSelected ? styles.listCardSelected : ""}`}
            onClick={() => onChange(option.id)}
            type="button"
        >
            {Icon && (
                <div className={styles.listCardIcon}>
                    {option.iconW != null ? (
                        <Icon width={option.iconW} height={option.iconH} />
                    ) : (
                        <Icon />
                    )}
                </div>
            )}
            <div className={styles.listCardLeft}>
                <span className={styles.cardTitle}>{option.title}</span>
                <span className={styles.cardDesc}>{option.description}</span>
            </div>
            <div className={styles.listCardRight}>
                <span
                    className={`${styles.listBadge} ${option.badgeType === "primary" ? styles.listBadgePrimary : styles.listBadgeNeutral}`}
                >
                    {option.badge}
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

export default ListRadioCard;
