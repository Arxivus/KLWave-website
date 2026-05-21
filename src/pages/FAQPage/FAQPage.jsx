import styles from "./FAQPage.module.css";
import AccordionCard from "@components/AccordionCard/AccordionCard";
import { ReactComponent as QuestionIcon } from "@assets/icons/Circle_Help.svg";

const FAQPage = () => {
    return (
        <div className={styles.faqPage}>
            <div className={styles.faqHeader}>
                <h1>Часто задаваемые вопросы</h1>
                <p>
                    Здесь собраны ответы на самые популярные вопросы о наших
                    услугах, работе сервиса и сотрудничества с нашей компанией.
                </p>
            </div>

            <div className={styles.faqList}>
                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Чем занимается KLWave?"
                    fullWidth
                >
                    <p className={styles.answerText}>
                        KLWave занимается разработкой решений для автоматизации
                        бизнеса. Мы создаём веб-сервисы, MiniApp,
                        Telegram-ботов, системы аналитики, биометрические
                        модули, а также внедряем технологии искусственного
                        интеллекта и компьютерного зрения.
                    </p>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="С какими сферами вы работаете?"
                    fullWidth
                >
                    <p className={styles.answerText}>Мы специализируемся на:</p>
                    <ul className={styles.answerList}>
                        <li>строительных компаниях</li>
                        <li>логистике</li>
                        <li>вендинге</li>
                        <li>автоматизации внутренних бизнес-процессов</li>
                    </ul>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Какие услуги вы предоставляете?"
                    fullWidth
                >
                    <p className={styles.answerText}>Мы предоставляем:</p>
                    <ul className={styles.answerList}>
                        <li>аудит бизнес-процессов</li>
                        <li>разработку программного обеспечения</li>
                        <li>внедрение AI и LLM</li>
                        <li>создание Telegram MiniApp</li>
                        <li>разработку CRM и веб-сервисов</li>
                        <li>техническую поддержку и сопровождение</li>
                    </ul>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Сколько времени занимает разработка?"
                    fullWidth
                >
                    <p className={styles.answerText}>
                        Сроки зависят от сложности проекта. Небольшие сервисы и
                        MVP могут быть готовы за 2–4 недели, крупные системы —
                        от нескольких месяцев.
                    </p>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Вы работаете только с крупным бизнесом?"
                    fullWidth
                >
                    <p className={styles.answerText}>
                        Нет. Мы сотрудничаем как со средним бизнесом, так и с
                        крупными компаниями. Для каждого проекта подбирается
                        индивидуальное решение.
                    </p>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Можно ли заказать только аудит или консультацию?"
                    fullWidth
                >
                    <p className={styles.answerText}>
                        Да. Мы можем провести аудит текущих процессов, выявить
                        проблемные места и предложить варианты автоматизации без
                        полной разработки системы.
                    </p>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Какие технологии вы используете?"
                    fullWidth
                >
                    <p className={styles.answerText}>
                        Мы работаем с современными технологиями:
                    </p>
                    <ul className={styles.answerList}>
                        <li>Python</li>
                        <li>JavaScript / TypeScript</li>
                        <li>Telegram API</li>
                        <li>LLM и AI-модели</li>
                        <li>компьютерное зрение</li>
                        <li>облачные сервисы и веб-платформы</li>
                    </ul>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Как рассчитывается стоимость проекта?"
                    fullWidth
                >
                    <p className={styles.answerText}>Стоимость зависит от:</p>
                    <ul className={styles.answerList}>
                        <li>сложности задачи</li>
                        <li>объёма функционала</li>
                        <li>сроков разработки</li>
                        <li>интеграций с внешними системами</li>
                    </ul>
                    <p
                        className={styles.answerText}
                        style={{ marginTop: "12px" }}
                    >
                        После обсуждения проекта мы подготавливаем прозрачную
                        смету и план внедрения.
                    </p>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Оказываете ли вы поддержку после запуска?"
                    fullWidth
                >
                    <p className={styles.answerText}>
                        Да. Мы обеспечиваем техническую поддержку, обновления и
                        сопровождение после запуска проекта.
                    </p>
                </AccordionCard>

                <AccordionCard
                    icon={<QuestionIcon />}
                    title="Как начать сотрудничество?"
                    fullWidth
                >
                    <p className={styles.answerText}>
                        Вы можете оставить заявку через форму на сайте или
                        связаться с нами по телефону и электронной почте. А
                        также вы можете узнать примерную стоимость нужного вам
                        решения, пройдя бриф. Мы обсудим задачу и предложим
                        оптимальное решение.
                    </p>
                </AccordionCard>
            </div>
        </div>
    );
};

export default FAQPage;
