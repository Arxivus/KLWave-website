import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Popup.module.css";

/**
 * @param {boolean} isOpen - попап открыт
 * @param {function} onClose - закрытие попапа (нажатие ×, Escape или клик по подложке)
 * @param {boolean} withBlur - применить блюр к подложке
 * @param {ReactNode} icon - иконка над заголовком
 * @param {string} title - заголовок попапа
 * @param {string} description - текст описания
 * @param {string} buttonText - текст кнопки действия
 * @param {function} onButtonClick - callback кнопки действия
 * @param {ReactNode} children - произвольное содержимое (заменяет title/description/buttonText)
 * @param {string} className - дополнительный CSS-класс для карточки попапа
 */
const Popup = ({
    isOpen,
    onClose,
    withBlur = false,
    icon,
    title,
    description,
    buttonText,
    onButtonClick,
    children,
    className = "",
}) => {
    const [isOpened, setIsOpened] = useState(isOpen);
    const onCloseRef = useRef(onClose);
    useEffect(() => {
        onCloseRef.current = onClose;
    });
    useEffect(() => {
        setIsOpened(isOpen);
    }, [isOpen]);

    useEffect(() => {
        if (!isOpened) return;

        const handleKey = (e) => {
            if (e.key === "Escape") {
                onCloseRef.current?.();
                setIsOpened(false);
            }
        };

        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [isOpened]);

    if (!isOpened) return null;

    const overlayClass = [styles.overlay, withBlur ? styles.blur : ""]
        .filter(Boolean)
        .join(" ");

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onCloseRef.current?.();
            setIsOpened(false);
        }
    };

    const handleCloseClick = () => {
        onCloseRef.current?.();
        setIsOpened(false);
    };

    return createPortal(
        <div
            className={overlayClass}
            onClick={handleOverlayClick}
            role="presentation"
        >
            <div
                className={`${styles.popup} ${className}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? "popup-title" : undefined}
            >
                <button
                    className={styles.closeBtn}
                    onClick={handleCloseClick}
                    aria-label="Закрыть"
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M15 5L5 15M5 5L15 15"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>

                {children ?? (
                    <>
                        {icon && (
                            <div className={styles.iconWrapper}>{icon}</div>
                        )}
                        {title && (
                            <h2 id="popup-title" className={styles.title}>
                                {title}
                            </h2>
                        )}
                        {description && (
                            <p className={styles.description}>{description}</p>
                        )}
                        {buttonText && (
                            <button
                                className={styles.actionBtn}
                                onClick={onButtonClick}
                            >
                                {buttonText}
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>,
        document.body,
    );
};

export default Popup;
