import styles from "./LogisticsAppPage.module.css";
import logisticImg from "@assets/images/logistic.png";
import AccordionCard from "@components/AccordionCard/AccordionCard";
import Card from "@components/Card/Card";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

import { ReactComponent as TriangleWarning } from "@assets/icons/Triangle_Warning.svg";
import { ReactComponent as TriangleWarn } from "@assets/icons/Triangle_Warn.svg";
import { ReactComponent as Checked } from "@assets/icons/Checked.svg";
import { ReactComponent as TrendingUp } from "@assets/icons/Trending_Up.svg";
import { ReactComponent as ShoppingBag } from "@assets/icons/Shopping_Bag.svg";
import { ReactComponent as SupportIcon } from "@assets/icons/Support.svg";
import { ReactComponent as B2BIcon } from "@assets/icons/B2B.svg";
import step2ImgLogistic from '@assets/images/demo/logistics/step-2.png';

const LogisticsAppPage = () => {
    const navigate = useNavigate();

    const handleLaunchDemo = () => {
        navigate(`/${ROUTER.DEMO.path}/${ROUTER.DEMO.children.LOGISTIC_DEMO.path}/1`);
    };

    return (
        <div className={styles.page}>
            <h1>Мини-приложение для логистической компании</h1>

            <div className={styles.intro}>
                <p className={styles.introBold}>
                    KLWave разработала мини-приложение, которое упростило подачу
                    заявок на логистические услуги. Вместо заявок по электронной
                    почте и телефону компания получила удобный цифровой канал,
                    где клиенты могут быстро оставить заявку, а сотрудники —
                    оперативно её обработать.
                </p>
                <p className={styles.introText}>
                    Транспортная компания работает на рынке грузоперевозок с
                    2002 года. Более 20 лет мы успешно доставляем грузы по
                    России, в страны СНГ и дальнего зарубежья. Широкая география
                    присутствия включает Москву, Санкт-Петербург, Тюмень,
                    Екатеринбург, Сургут, Нижневартовск, Новый Уренгой,
                    Челябинск, Пермь и другие города, что делает их услуги
                    доступными по всей стране.
                </p>
            </div>

            <img
                src={logisticImg}
                alt="Мини-приложение для логистики"
                className={styles.heroImage}
            />

            <section className={styles.section}>
                <h3>От проблемы к результату</h3>
                <div className={styles.accordionList}>
                    <AccordionCard
                        icon={<TriangleWarning />}
                        title="Проблема"
                        variant="danger"
                        fullWidth
                        defaultOpen
                    >
                        <p>
                            Заявки на перевозку поступали по электронной почте и
                            телефону. Из-за этого обращения могли теряться среди
                            писем, менеджерам приходилось обрабатывать их
                            вручную, а клиентам — ждать ответа или повторно
                            связываться с компанией, чтобы оставить заявку и
                            уточнить статус.
                        </p>
                        <p>
                            Компания рисковала терять потенциальных клиентов
                            из-за долгого ответа и разрозненной коммуникации.
                        </p>
                    </AccordionCard>
                    <AccordionCard
                        icon={<Checked />}
                        title="Решение"
                        fullWidth
                        defaultOpen
                    >
                        <p>
                            KLWave предложила не усложнять процесс, а убрать
                            главный источник потерь — заявки через звонки, почту
                            и разрозненные сообщения.
                        </p>
                        <p>
                            Для компании разработали мини-приложение, через
                            которое клиент может самостоятельно оставить заявку
                            на перевозку: выбрать услугу, указать маршрут,
                            параметры груза и контактные данные.
                        </p>
                    </AccordionCard>
                    <AccordionCard
                        icon={<TrendingUp />}
                        title="Результат"
                        fullWidth
                        defaultOpen
                    >
                        <p>
                            Раньше часть обращений могла теряться: клиент
                            позвонил, менеджер не успел записать детали, письмо
                            ушло в длинную переписку, кто-то забыл передать
                            информацию дальше. Из-за этого клиент мог не
                            дождаться ответа и обратиться в другую компанию.
                        </p>
                        <p>
                            После внедрения мини-приложения процесс стал проще:
                            клиент сам оставляет нужные данные, а менеджеры
                            получают заявку в удобном виде и могут быстрее
                            начать работу.
                        </p>
                    </AccordionCard>
                </div>
            </section>

            <section className={styles.section}>
                <h3>Как мы работали</h3>
                <div className={styles.stepsGrid}>
                    <div className={styles.step}>
                        <span className={styles.stepBadge}>1</span>
                        <p className={styles.stepTitle}>
                            Изучили текущий процесс
                        </p>
                        <p className={styles.stepDescription}>
                            Изучили все каналы связи компании с клиентами и
                            выяснили, как клиенты оставляют заявки
                        </p>
                    </div>
                    <div className={styles.step}>
                        <span className={styles.stepBadge}>2</span>
                        <p className={styles.stepTitle}>Нашли слабые места</p>
                        <p className={styles.stepDescription}>
                            Данные приходится уточнять повторно, а обращения
                            сложно быстро контролировать
                        </p>
                    </div>
                    <div className={styles.step}>
                        <span className={styles.stepBadge}>3</span>
                        <p className={styles.stepTitle}>
                            Упростили путь клиента
                        </p>
                        <p className={styles.stepDescription}>
                            Мини-приложение сделали простым: минимум шагов,
                            понятные поля и быстрая отправка заявки.
                        </p>
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <h3>Кому подходит такое решение</h3>
                <div className={styles.cardsGrid}>
                    <Card
                        icon={<ShoppingBag />}
                        title="Интернет-магазинам"
                        description="Показывайте каталог, акции и новинки прямо в мессенджере и получайте больше заявок."
                        variant="default"
                        isIconWithTitle
                    />
                    <Card
                        icon={<SupportIcon />}
                        title="Сервисным компаниям"
                        description="Упростите запись, консультации и приём заявок без перехода на сторонние сайты."
                        variant="default"
                        isIconWithTitle
                    />
                    <Card
                        icon={<B2BIcon />}
                        title="B2B и оптовым компаниям"
                        description="Предоставляйте прайс-листы, спецпредложения и собирайте лиды от партнёров."
                        variant="default"
                        isIconWithTitle
                    />
                </div>
            </section>

            <section className={styles.section}>
                <h3>Демонстрация решения</h3>
                <p className={styles.demoSubtitle}>
                    Демо показывает мини-приложение, в котором клиент проходит
                    путь от выбора услуги до отправки заявки.
                </p>
                <div className={styles.demoContainer}>
                    <img
                        src={step2ImgLogistic}
                        alt="Визуализация демо"
                    />
                    <div className={styles.demoContent}>
                        <div className={styles.warningCard}>
                            <div className={styles.warningHeader}>
                                <p className={styles.warningTitle}>
                                    Предупреждение
                                </p>
                                <TriangleWarn className={styles.warningIcon} />
                            </div>
                            <p className={styles.warningText}>
                                Демо представлено в обезличенном формате.
                                Реальные данные заказчика не раскрываются
                            </p>
                        </div>
                        <div className={styles.demoButtonWrapper}>
                            <ButtonComponent
                                isContentCentered
                                size="sm"
                                onClick={handleLaunchDemo}
                            >
                                Запустить демо
                            </ButtonComponent>
                        </div>
                    </div>
                </div>
                <div className={styles.ctaButtons}>
                    <ButtonComponent
                        isContentCentered
                        isWidthGriddy
                        isSecondStyleUsed
                        size="sm"
                    >
                        Узнать стоимость такого решения
                    </ButtonComponent>
                    <ButtonComponent isContentCentered isWidthGriddy size="sm">
                        Перейти к списку услуг
                    </ButtonComponent>
                </div>
            </section>
        </div>
    );
};

export default LogisticsAppPage;
