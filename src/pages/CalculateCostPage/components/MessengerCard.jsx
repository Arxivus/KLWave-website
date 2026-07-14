import styles from "../CalculateCostPage.module.css";
import { MESSENGER_LOGOS } from "../utils/iconMaps";

const MessengerCard = ({ option, selected, onChange }) => {
    const isSelected = selected === option.id;
    const logo = MESSENGER_LOGOS[option.iconType];
    return (
        <button
            className={`${styles.messengerCard} ${isSelected ? styles.messengerCardSelected : ""}`}
            onClick={() => onChange(option.id)}
            type="button"
        >
            <div className={styles.messengerCardControl}>
                <div
                    className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                >
                    {isSelected && <div className={styles.radioInner} />}
                </div>
            </div>
            <img src={logo} alt={option.title} className={styles.messengerLogo} />
            <span className={styles.messengerTitle}>{option.title}</span>
            {isSelected && option.badgeText && (
                <div className={styles.messengerBadge}>{option.badgeText}</div>
            )}
        </button>
    );
};

export default MessengerCard;
