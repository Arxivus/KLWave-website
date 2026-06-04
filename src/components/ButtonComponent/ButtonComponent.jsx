import { ReactComponent as ArrowLeftSvg } from "@assets/icons/ArrowLeft.svg";
import { ReactComponent as ArrowRightSvg } from "@assets/icons/ArrowRight.svg";
import { BUTTON_ARROW_ORIENTATION } from "../../constants/buttonArrowOrientation";
import styles from "./ButtonComponent.module.css";

/**
 * @param {ReactNode} children - содержимое кнопки (текст)
 * @param {string} arrowOrientation - сторона иконки: 'left' | 'right'; если не задано — иконки нет
 * @param {ReactNode} icon - готовый JSX-элемент иконки (например <PowerIcon />); заменяет стандартную стрелку
 * @param {'md'|'sm'} size - размер: 'md' (высота 56, шрифт 20) | 'sm' (высота 48, шрифт 16)
 * @param {boolean} isWidthGriddy - занимает всю ширину родителя
 * @param {boolean} isContentCentered - центрировать содержимое
 * @param {boolean} isSecondStyleUsed - использовать второй стиль (заливка цветом)
 * @param {function} onClick - callback при нажатии
 * @param {boolean} disabled - кнопка заблокирована
 * @param {string} className - дополнительный CSS-класс
 */
const ButtonComponent = ({
    children,
    arrowOrientation = null,
    icon = null,
    size = "md",
    isWidthGriddy = false,
    isContentCentered = false,
    isSecondStyleUsed = false,
    onClick,
    className = "",
    disabled = false,
}) => {
    const leftIcon =
        arrowOrientation === BUTTON_ARROW_ORIENTATION.LEFT
            ? (icon ?? <ArrowLeftSvg />)
            : null;

    const rightIcon =
        arrowOrientation === BUTTON_ARROW_ORIENTATION.RIGHT
            ? (icon ?? <ArrowRightSvg />)
            : null;

    return (
        <button
            className={[
                styles.wrapper,
                isSecondStyleUsed ? styles.secondStyle : "",
                size === "sm" ? styles.small : "",
                size === "md" ? styles.middle : "",
                isWidthGriddy ? styles.griddyWidth : "",
                className,
            ].filter(Boolean).join(" ")}
            style={{
                justifyContent: isContentCentered ? "center" : "",
            }}
            onClick={onClick}
            disabled={disabled}
        >
            {leftIcon}
            <p className={styles.textContent}>{children}</p>
            {rightIcon}
        </button>
    );
};

export default ButtonComponent;
