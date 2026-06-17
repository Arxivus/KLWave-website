import styles from "./AnalyticsZolotoyPage.module.css";
import zolotoyImg from "@assets/images/zolotoy.png";
import AccordionCard from "@components/AccordionCard/AccordionCard";
import Card from "@components/Card/Card";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

import { ReactComponent as TriangleWarn } from "@assets/icons/Triangle_Warn.svg";
import { ReactComponent as Checked } from "@assets/icons/Checked.svg";
import { ReactComponent as TrendingUp } from "@assets/icons/Trending_Up.svg";
import { ReactComponent as BuildingIcon } from "@assets/icons/Building.svg";
import { ReactComponent as UsersGroupIcon } from "@assets/icons/Users_Group.svg";
import { ReactComponent as FileDocumentIcon } from "@assets/icons/File_Document.svg";
import { ReactComponent as TriangleWarning } from "@assets/icons/Triangle_Warning.svg";
import step1ImgZolotoy from '@assets/images/demo/zolotoy/step-1.png';

const AnalyticsZolotoyPage = () => {
    const navigate = useNavigate();

    const handleLaunchDemo = () => {
        navigate(`/${ROUTER.DEMO.path}/${ROUTER.DEMO.children.ZOLOTOY_DEMO.path}/1`);
    };

    return (
        <div className={styles.page}>
            <h1>Аналитическая система для ТРЦ «Золотой»</h1>

            <div className={styles.intro}>
                <p className={styles.introBold}>
                    KLWave помогла заказчику увидеть реальную картину по
                    бюджету, подрядчикам, сметам, актам КС-2 и оплатам. Вместо
                    разрозненных файлов и ручного контроля компания получила
                    единый аналитический контур, который показывает отклонения,
                    риски переплат и открытые обязательства. После внедрения
                    аналитической системы, компании удалось сэкономить 50 млн
                    рублей за год.
                </p>
                <p className={styles.introText}>
                    ТРЦ «Золотой» — новая визитная карточка Екатеринбурга. Это
                    крупнейший в России, за пределами Москвы, суперрегиональный
                    торгово-развлекательный центр, интегрированный в
                    транспортную систему города.
                </p>
            </div>

            <img
                src={zolotoyImg}
                alt="Аналитическая система для ТРЦ Золотой"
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
                            До внедрения системы у заказчика не было единого
                            прозрачного контура для контроля строительного
                            проекта. Данные по бюджету, сметам, объёмам работ,
                            актам КС-2, оплатам, подрядчикам и файлам хранились
                            в разных местах: в Excel-таблицах, PDF-документах,
                            локальных сметах, почте и отдельных рабочих файлах
                            сотрудников.
                        </p>
                        <p>
                            Из-за этого руководству было сложно быстро получить
                            актуальную картину по стройке: какие работы уже
                            выполнены, какие подтверждены актами, сколько денег
                            фактически потрачено, какие суммы уже оплачены
                            подрядчикам и какие обязательства ещё остаются
                            открытыми.
                        </p>
                        <p>
                            Основная сложность заключалась в том, что финансовые
                            и строительные данные существовали отдельно друг от
                            друга. Сметы показывали один объём, акты КС-2
                            подтверждали другой, фактическое исполнение могло
                            отличаться от плана, а оплаты не всегда было легко
                            сопоставить с конкретными работами и документами. В
                            результате проверка занимала много времени и
                            зависела от ручной сверки. И самое критичное —
                            процесс строительства постоянно замедлялся.
                        </p>
                    </AccordionCard>
                    <AccordionCard
                        icon={<Checked />}
                        title="Решение"
                        fullWidth
                        defaultOpen
                    >
                        <p>
                            KLWave разработала аналитическую систему, которая
                            объединила ключевые данные стройки в одном
                            интерфейсе: сметы, объёмы работ, акты КС-2, оплаты,
                            подрядчиков и файлы по строительным блокам.
                        </p>
                        <p>
                            Перед разработкой команда выехала на объект, провела
                            интервью с отделами и изучила, как реально устроен
                            процесс контроля строительства. На основе этого был
                            собран единый контур данных, где можно быстро
                            сравнивать план, факт, подтверждённые работы и
                            оплаченные суммы.
                        </p>
                    </AccordionCard>
                    <AccordionCard
                        icon={<TrendingUp />}
                        title="Результат"
                        fullWidth
                        defaultOpen
                    >
                        <p>
                            После внедрения системы заказчик получил прозрачную
                            картину по строительному проекту. Руководство стало
                            видеть, какие работы выполнены, что подтверждено
                            актами КС-2, сколько уже оплачено и какие суммы ещё
                            остаются открытыми.
                        </p>
                        <p>
                            Система помогла быстрее находить расхождения между
                            бюджетом, фактом, документами и оплатами. Это
                            снизило риск переплат, упростило контроль
                            подрядчиков и ускорило принятие управленческих
                            решений.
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
                            Посещение стройплощадки
                        </p>
                        <p className={styles.stepDescription}>
                            Изучили объект, этапы работ и ключевые точки
                            контроля
                        </p>
                    </div>
                    <div className={styles.step}>
                        <span className={styles.stepBadge}>2</span>
                        <p className={styles.stepTitle}>Интервью с отделами</p>
                        <p className={styles.stepDescription}>
                            Провели интервью с производственно-техническим
                            отделом, ознакомились с закупками и подрядчиками
                        </p>
                    </div>
                    <div className={styles.step}>
                        <span className={styles.stepBadge}>3</span>
                        <p className={styles.stepTitle}>Анализ процессов</p>
                        <p className={styles.stepDescription}>
                            Выявили узкие места, дублирование данных и потери в
                            управлении стоимостью
                        </p>
                    </div>
                    <div className={styles.step}>
                        <span className={styles.stepBadge}>4</span>
                        <p className={styles.stepTitle}>Разработка системы</p>
                        <p className={styles.stepDescription}>
                            Создали удобную и прозрачную систему, которая
                            объединяет данные и предоставляет управляемый доступ
                        </p>
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <h3>Кому подходит такое решение</h3>
                <div className={styles.cardsGrid}>
                    <Card
                        icon={<BuildingIcon />}
                        title="Строительным компаниям"
                        description="Контролируйте фактическое исполнение работ и снижайте потери на объектах."
                        variant="default"
                        isIconWithTitle
                    />
                    <Card
                        icon={<UsersGroupIcon />}
                        title="Генподрядчикам"
                        description="Получайте прозрачную картину по срокам, объёмам и качеству выполнения."
                        variant="default"
                        isIconWithTitle
                    />
                    <Card
                        icon={<FileDocumentIcon />}
                        title="Техническим заказчикам"
                        description="Выявляйте отклонения, контролируйте процессы и принимайте решения на основе данных."
                        variant="default"
                        isIconWithTitle
                    />
                </div>
            </section>

            <section className={styles.section}>
                <h3>Демонстрация решения</h3>
                <p className={styles.demoSubtitle}>
                    Демо показывает принцип работы системы: как команда
                    контролирует бюджет, акты КС-2, оплаты, подрядчиков и
                    отклонения по строительным блокам
                </p>
                <div className={styles.demoContainer}>
                    <img
                        src={step1ImgZolotoy}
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
                                Реальные данные заказчика не раскрываются:
                                финансовые показатели, документы, подрядчики и
                                внутренние сведения скрыты или заменены на
                                примерные значения.
                            </p>
                        </div>
                        <div className={styles.demoButtonWrapper}>
                            <ButtonComponent 
                                isContentCentered size="sm"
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

export default AnalyticsZolotoyPage;
