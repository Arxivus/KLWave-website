import { useState } from "react";
import styles from "./AccordionCard.module.css";

/**
 * @param {ReactNode} icon - иконка в заголовке (цвет наследуется от варианта)
 * @param {string} title - заголовок секции
 * @param {ReactNode} children - разворачиваемое содержимое
 * @param {'outlined'|'danger'} variant     - цветовой вариант: синяя или красная рамка
 * @param {boolean} defaultOpen - открыт ли по умолчанию (неуправляемый режим)
 * @param {boolean} isOpen - управляемое состояние открытия (если передан — режим управляемый)
 * @param {function} onToggle - callback при переключении; получает новое состояние (boolean)
 * @param {boolean} fullWidth - занимает всю ширину родителя
 * @param {string} className - дополнительный CSS-класс
 */
const AccordionCard = ({
    icon,
    title,
    children,
    variant = "outlined",
    defaultOpen = false,
    isOpen: controlledOpen,
    onToggle,
    fullWidth = false,
    className = "",
}) => {
    const isControlled = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = isControlled ? controlledOpen : internalOpen;

    const toggle = () => {
        if (!isControlled) setInternalOpen((v) => !v);
        onToggle?.(!isOpen);
    };

    const cardClass = [
        styles.card,
        styles[variant],
        fullWidth ? styles.fullWidth : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={cardClass}>
            <button
                className={styles.header}
                onClick={toggle}
                aria-expanded={isOpen}
            >
                <div className={styles.headerLeft}>
                    {icon && <span className={styles.icon}>{icon}</span>}
                    <span className={styles.title}>{title}</span>
                </div>
                <span
                    className={[
                        styles.chevron,
                        isOpen ? styles.chevronOpen : "",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <svg
                        width="19"
                        height="11"
                        viewBox="0 0 19 11"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M1.16602 9.33366L9.33268 1.16699L17.4994 9.33366"
                            stroke="#2D2E2E"
                            stroke-width="2.33333"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </span>
            </button>

            <div
                className={[styles.bodyWrapper, isOpen ? styles.open : ""]
                    .filter(Boolean)
                    .join(" ")}
            >
                <div className={styles.bodyInner}>
                    <div className={styles.divider} />
                    <div className={styles.body}>{children}</div>
                </div>
            </div>
        </div>
    );
};

export default AccordionCard;
