import styles from "./Input.module.css";
import { ReactComponent as Warning } from "@assets/icons/Warning.svg";

/**
 * @param {string} value - текущее значение поля
 * @param {function} onChange - обработчик изменения значения
 * @param {string} placeholder - текст-заглушка
 * @param {string} label - лейбл, отображаемый над полем
 * @param {ReactComponent} icon - Иконка справа в поле ввода
 * @param {string|boolean} error - сообщение об ошибке (строка) или флаг ошибки (true)
 * @param {string} type - тип поля: text | password | email | number и т.д.
 * @param {boolean} disabled - поле недоступно для ввода
 * @param {boolean} fullWidth - занимает всю ширину родительского блока
 * @param {boolean} readOnly - Поле только для чтения
 * @param {string} className - дополнительный CSS-класс
 * @param {string} labelClassName - дополнительный CSS-класс для label
 */
const Input = ({
    value,
    onChange,
    placeholder = "Введите текст...",
    label,
    icon,
    error,
    type = "text",
    disabled = false,
    fullWidth = false,
    readOnly = false,
    className = "",
    labelClassName = "",
    ...rest
}) => {
    const wrapperClass = [
        styles.wrapper,
        fullWidth ? styles.fullWidth : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const inputClass = [
        styles.input,
        error ? styles.hasError : "",
        disabled ? styles.disabled : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={wrapperClass}>
            {label && <span className={`${styles.label} ${labelClassName}`}>{label}</span>}
            <div className={styles.inputWrapper}>
                <input
                    className={inputClass}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    type={type}
                    disabled={disabled}
                    readOnly={readOnly}
                    {...rest}
                />
                {icon && (
                    <button
                        type="button"
                        className={styles.iconWrapper}
                    >
                        {icon}
                    </button>
                )}
            </div>
            {error && typeof error === "string" && (
                <span className={styles.errorMessage}>
                    <Warning />
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
