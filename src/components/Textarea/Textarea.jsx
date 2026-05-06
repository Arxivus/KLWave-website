import styles from "./Textarea.module.css";

/**
 * @param {string} value - текущее значение поля
 * @param {function} onChange - обработчик изменения значения
 * @param {string} placeholder - текст-заглушка
 * @param {string|boolean} error - сообщение об ошибке (строка) или флаг ошибки (true)
 * @param {boolean} disabled - поле недоступно для ввода
 * @param {boolean} fullWidth - занимает всю ширину родительского блока
 * @param {number} rows - количество отображаемых строк
 * @param {string} className - дополнительный CSS-класс
 */
const Textarea = ({
    value,
    onChange,
    placeholder = "Введите текст здесь...",
    error,
    disabled = false,
    fullWidth = false,
    rows = 3,
    className = "",
    ...rest
}) => {
    const wrapperClass = [
        styles.wrapper,
        fullWidth ? styles.fullWidth : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const textareaClass = [
        styles.textarea,
        error ? styles.hasError : "",
        disabled ? styles.disabled : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={wrapperClass}>
            <textarea
                className={textareaClass}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                rows={rows}
                {...rest}
            />
            {error && typeof error === "string" && (
                <span className={styles.errorMessage}>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle
                            cx="8"
                            cy="8"
                            r="7.5"
                            stroke="var(--fc-error)"
                        />
                        <path
                            d="M8 4.5V8.5"
                            stroke="var(--fc-error)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                        <circle
                            cx="8"
                            cy="11"
                            r="0.75"
                            fill="var(--fc-error)"
                        />
                    </svg>
                    {error}
                </span>
            )}
        </div>
    );
};

export default Textarea;
