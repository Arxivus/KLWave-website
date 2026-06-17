import { useState } from "react";
import ButtonComponent from "../ButtonComponent/ButtonComponent";
import Input from "../Input/Input";
import Textarea from "../Textarea/Textarea";
import styles from "./FeedbackForm.module.css";

/**
 * @param {function} onSubmit    - callback при отправке формы; получает объект { name, phone, email, comment }
 * @param {string}   buttonText  - текст кнопки отправки
 * @param {string}   className   - дополнительный CSS-класс контейнера
 */
const FeedbackForm = ({
    onSubmit,
    buttonText = "Оставить заявку на MiniApp",
    className = "",
}) => {
    const [values, setValues] = useState({
        name: "",
        phone: "",
        email: "",
        comment: "",
    });

    const handleChange = (field) => (e) =>
        setValues((prev) => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit?.(values);
    };

    return (
        <form
            className={[styles.form, className].filter(Boolean).join(" ")}
            onSubmit={handleSubmit}
            noValidate
        >
            <Input
                fullWidth
                placeholder="Фамилия Имя Отчество"
                value={values.name}
                onChange={handleChange("name")}
            />

            <div className={styles.row}>
                <Input
                    fullWidth
                    placeholder="Телефон"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange("phone")}
                />
                <Input
                    fullWidth
                    placeholder="Электронная почта"
                    type="email"
                    value={values.email}
                    onChange={handleChange("email")}
                />
            </div>

            <Textarea
                className={styles.commentTextarea}
                fullWidth
                placeholder="Комментарий"
                value={values.comment}
                onChange={handleChange("comment")}
                rows={4}
            />

            <ButtonComponent
                isSecondStyleUsed
                isWidthGriddy
                isContentCentered
            >
                {buttonText}
            </ButtonComponent>
        </form>
    );
};

export default FeedbackForm;
