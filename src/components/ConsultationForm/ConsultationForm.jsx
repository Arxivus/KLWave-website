import styles from './ConsultationForm.module.css'
import { submitFeedback } from "@utils/api";
import FeedbackForm from '@components/FeedbackForm/FeedbackForm'

import { ReactComponent as CircleCheck } from '@assets/icons/Circle_Check.svg'

const ConsultationForm = () => {
    const handleSubmit = async (values) => {
        await submitFeedback({
            name: values.name,
            phone: values.phone,
            email: values.email,
            comment: values.comment,
        });
    };

    return (
        <div className={styles.consultationContainer}>
            <div className={styles.textWrapper}>
                <h2 className={styles.title}>Не знаете, какое решение подойдет вам?</h2>
                <p className={styles.subtitle}>
                    Отправьте заявку и мы свяжемся с вами в ближайшее время для обсуждения деталей
                </p>
                <ul className={styles.benefits}>
                    <li>
                        <CircleCheck className={styles.icon} />
                        <p>Бесплатная консультация</p>
                    </li>
                    <li>
                        <CircleCheck className={styles.icon} />
                        <p>Ответим на ваши вопросы</p>
                    </li>
                    <li>
                        <CircleCheck className={styles.icon} />
                        <p>Подберём оптимальное решение</p>
                    </li>
                </ul>
            </div>
            <FeedbackForm
                onSubmit={handleSubmit}
                buttonText='Отправить' 
                className={styles.form}
            />
        </div>
    )
}


export default ConsultationForm