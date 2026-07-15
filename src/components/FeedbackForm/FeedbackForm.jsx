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
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (field) => (e) =>
        setValues((prev) => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError("");
        setIsSuccess(false);

        if (!values.name.trim() || !values.phone.trim() || !values.email.trim()) {
            setSubmitError("Заполните имя, телефон и email");
            return;
        }

        if (typeof onSubmit !== "function") {
            return;
        }

        setIsSubmitting(true);
        try {
            await onSubmit({
                name: values.name.trim(),
                phone: values.phone.trim(),
                email: values.email.trim(),
                comment: values.comment.trim(),
            });
            setValues({
                name: "",
                phone: "",
                email: "",
                comment: "",
            });
            setIsSuccess(true);
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : "Не удалось отправить заявку");
        } finally {
            setIsSubmitting(false);
        }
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
                disabled={isSubmitting}
                className={styles.submitButton}
            >
                {isSubmitting ? "Отправляем..." : buttonText}
            </ButtonComponent>
            {submitError ? <p className={styles.errorText}>{submitError}</p> : null}
            {isSuccess ? <p className={styles.successText}>Заявка отправлена. Мы скоро свяжемся с вами.</p> : null}
        </form>
    );
};

export default FeedbackForm;
