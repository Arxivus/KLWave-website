import styles from './CompanyCasesSection.module.css'
import ZolotoyImg from '@assets/images/zolotoy.png';
import LogisticImg from '@assets/images/logistic.png';
import BiometricsImg from '@assets/images/biometrics.png';
import CompanyCase from '@components/CompanyCase/CompanyCase'
import Card from '@components/Card/Card';
import { ReactComponent as Triangle_Warning } from '@assets/icons/Triangle_Warning.svg';
import { ReactComponent as Circle_Check } from '@assets/icons/Circle_Check.svg';
import { ReactComponent as Trending_Up } from '@assets/icons/Trending_Up.svg';
import { ReactComponent as Building } from '@assets/icons/Building.svg';
import { ReactComponent as Users } from '@assets/icons/Users.svg';
import { ReactComponent as File_Document } from '@assets/icons/File_Document.svg';
import { ReactComponent as Shopping_Bag } from '@assets/icons/Shopping_Bag.svg';
import { ReactComponent as B2B } from '@assets/icons/B2B.svg';
import { ReactComponent as Support } from '@assets/icons/Support.svg';
import { ReactComponent as Printer } from '@assets/icons/Printer.svg';
import { ReactComponent as Desktop_Tower } from '@assets/icons/Desktop_Tower.svg';
import { ReactComponent as Car_Auto } from '@assets/icons/Car_Auto.svg';
import CaseOtherModels from '@components/CaseOtherModels/CaseOtherModels';
import { modelsList } from '@constants/data';
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";


const CompanyCasesSection = () => {
    const navigate = useNavigate();

    const handleCaseClick = (url) => {
        return () => {
            navigate(`/${ROUTER.CASES_DETAIL.path}/${url}`);
        };
    };

    return (
        <div className={styles.casesSection}>
            <h2>Что мы предлагаем</h2>
            <CompanyCase
                caseImageUrl={ZolotoyImg}
                caseTitle={'Аналитическая система для ТРЦ «Золотой»'}
                caseDescr={'KLWave помогла заказчику увидеть реальную картину по бюджету, подрядчикам, сметам, актам КС-2 и оплатам. Вместо разрозненных файлов и ручного контроля компания получила единый аналитический контур, который показывает отклонения, риски переплат и открытые обязательства. После внедрения аналитической системы, компании удалось сэкономить 50 млн рублей за год.'}
                aboutClientText={'ТРЦ «Золотой» — новая визитная карточка Екатеринбурга. Это крупнейший в России, за пределами Москвы, суперрегиональный торгово-развлекательный центр, интегрированный в транспортную систему города.'}
                buttonText={'Подробнее о кейсе'}
                hideButton
            >
                <div className={styles.casePointsBlock}>
                    <Card
                        icon={<Triangle_Warning />}
                        variant={'danger'}
                        isIconWithTitle={true}
                        title={'Проблема'}
                        description={'Отсутствие прозрачности в бюджетах, подрядчиках, актах КС-2 и платежах. Данные хранились в разрозненных файлах, что усложняло контроль затрат и выявление отклонений.'}
                    ></Card>
                    <Card
                        icon={<Circle_Check />}
                        variant={'outlined'}
                        isIconWithTitle={true}
                        title={'Решение'}
                        description={'Мы внедрили единую аналитическую систему, связав сметы, объёмы работ, КС-2 и платежи в одном контуре. Автоматизировали сбор данных, проверки и формирование отчетности.'}
                    ></Card>
                    <Card
                        icon={<Trending_Up />}
                        variant={'outlined'}
                        isIconWithTitle={true}
                        title={'Результат'}
                        description={'Руководство получает актуальные данные в режиме реального времени, видит отклонения и контролирует бюджеты. Экономия за счет исключения переплат – 50 млн рублей в год.'}
                    ></Card>
                </div>
                <span className={styles.forWhoTitle}>Кому подходит Аналитика KLWave</span>
                <div className={styles.forWhoCards}>
                    <Card
                        icon={<Building />}
                        variant={'default'}
                        title={'Строительным компаниям'}
                        description={'Контролируйте фактическое исполнение работ и снижайте потери на объектах.'}
                    ></Card>
                    <Card
                        icon={<Users />}
                        variant={'default'}
                        title={'Генподрядчикам'}
                        description={'Получайте прозрачную картину по срокам, объёмам и качеству выполнения.'}
                    ></Card>
                    <Card
                        icon={<File_Document />}
                        variant={'default'}
                        title={'Техническим заказчикам'}
                        description={'Выявляйте отклонения, контролируйте процессы и принимайте решения на основе данных.'}
                    ></Card>
                </div>
                <div className={styles.buttonWrapper}>
                    <ButtonComponent
                        isWidthGriddy
                        className={styles.caseBtn}
                        isSecondStyleUsed={true}
                        arrowOrientation={"right"}
                        onClick={handleCaseClick(ROUTER.CASES_DETAIL.children.ZOLOTOY)}
                    >
                        Подробнее о кейсе
                    </ButtonComponent>
                </div>
            </CompanyCase>
            <CompanyCase
                caseImageUrl={LogisticImg}
                caseTitle={'Мини-приложение для логистической компании'}
                caseDescr={'KLWave разработала мини-приложение, которое упростило подачу заявок на логистические услуги. Вместо заявок по электронной почте и телефону компания получила удобный цифровой канал, где клиенты могут быстро оставить заявку, а сотрудники — оперативно её обработать.'}
                aboutClientText={'Транспортная компания работает на рынке грузоперевозок с 2002 года. Более 20 лет мы успешно доставляем грузы по России, в страны СНГ и дальнего зарубежья. Широкая география присутствия включает Москву, Санкт-Петербург, Тюмень, Екатеринбург, Сургут, Нижневартовск, Новый Уренгой, Челябинск, Пермь и другие города, что делает их услуги доступными по всей стране.'}
                buttonText={'Подробнее о кейсе'}
                hideButton
            >
                <div className={styles.casePointsBlock}>
                    <Card
                        icon={<Triangle_Warning />}
                        variant={'danger'}
                        isIconWithTitle={true}
                        title={'Проблема'}
                        description={'Клиенты оставляли заявки через почту и телефон. Из-за этого обращения терялись, менеджеры тратили время на ручную обработку, а компания могла упускать потенциальных клиентов.'}
                    ></Card>
                    <Card
                        icon={<Circle_Check />}
                        variant={'outlined'}
                        isIconWithTitle={true}
                        title={'Решение'}
                        description={'Мы разработали мини-приложение для мессенджеров, через который клиент может быстро оставить заявку на логистическую услугу. Все обращения собираются в одном месте и становятся доступными для обработки сотрудниками.'}
                    ></Card>
                    <Card
                        icon={<Trending_Up />}
                        variant={'outlined'}
                        isIconWithTitle={true}
                        title={'Результат'}
                        description={'Компания получила удобный цифровой канал для приёма заявок, ускорила обработку обращений и снизила риск потери клиентов из-за долгой или разрозненной коммуникации.'}
                    ></Card>
                </div>
                <span className={styles.forWhoTitle}>Кому подходит Мини-приложение</span>
                <div className={styles.forWhoCards}>
                    <Card
                        icon={<Shopping_Bag />}
                        variant={'default'}
                        title={'Интернет-магазинам'}
                        description={'Показывайте каталог, акции и новинки прямо в мессенджере и получайте больше заявок.'}
                    ></Card>
                    <Card
                        icon={<Support />}
                        variant={'default'}
                        title={'Сервисным компаниям'}
                        description={'Упростите запись, консультации и приём заявок без перехода на сторонние сайты.'}
                    ></Card>
                    <Card
                        icon={<B2B />}
                        variant={'default'}
                        title={'B2B и оптовым компаниям'}
                        description={'Предоставляйте прайс-листы, спецпредложения и собирайте лиды от партнёров.'}
                    ></Card>
                </div>
                <div className={styles.buttonWrapper}>
                    <ButtonComponent
                        isWidthGriddy
                        className={styles.caseBtn}
                        isSecondStyleUsed={true}
                        arrowOrientation={"right"}
                        onClick={handleCaseClick(ROUTER.CASES_DETAIL.children.LOGISTIC)}
                    >
                        Подробнее о кейсе
                    </ButtonComponent>
                </div>
            </CompanyCase>
            <CompanyCase
                caseImageUrl={BiometricsImg}
                caseTitle={'Model C — биометрический модуль для транспорта'}
                caseDescr={'KLWave разрабатывает физические биометрические модули для контроля доступа, транспорта и входа в информационные системы. Такие решения помогают компаниям подтверждать личность пользователя без паролей, пропусков и ручной проверки, снижать риски несанкционированного доступа и автоматизировать процессы безопасности.'}
                aboutClientText={'Model C — это физический биометрический модуль, который устанавливается в транспортное средство, который может передавать данные в существующие системы компании.'}
                buttonText={'Подробнее о биометрических продуктах'}
                hideButton
            >
                <div className={styles.casePointsBlock}>
                    <Card
                        icon={<Triangle_Warning />}
                        variant={'danger'}
                        isIconWithTitle={true}
                        title={'Проблема'}
                        description={'В транспортных компаниях важно понимать, кто фактически управляет автомобилем, автобусом или спецтранспортом. Если доступ контролируется вручную — через ключи, пропуска, документы или отчёты — появляется риск, что транспортом воспользуется неавторизованный водитель.'}
                    ></Card>
                    <Card
                        icon={<Circle_Check />}
                        variant={'outlined'}
                        isIconWithTitle={true}
                        title={'Решение'}
                        description={'KLWave предложила Model C — физический биометрический модуль для транспорта. Устройство устанавливается в салоне, проверяет водителя перед началом работы и передаёт данные в систему контроля. Это помогает ограничивать доступ к управлению, фиксировать события и контролировать рабочее время.'}
                    ></Card>
                    <Card
                        icon={<Trending_Up />}
                        variant={'outlined'}
                        isIconWithTitle={true}
                        title={'Результат'}
                        description={'Прозрачный и управляемый процесс работы автопарка: доступ к транспорту становится контролируемым, события фиксируются автоматически, а ответственные сотрудники быстрее видят ситуации, требующие проверки.'}
                    ></Card>
                </div>
                <span className={styles.forWhoTitle}>Кому подходят биометрические модули</span>
                <div className={styles.forWhoCards}>
                    <Card
                        icon={<Printer />}
                        variant={'default'}
                        title={'Офисам и бизнес-центрам'}
                        description={'Автоматизируйте вход в помещения, сервисные зоны и рабочие пространства без пропусков, паролей и ручной проверки.'}
                    ></Card>
                    <Card
                        icon={<Desktop_Tower />}
                        variant={'default'}
                        title={'Компаниям с корпоративными системами'}
                        description={'Обеспечьте безопасный вход в рабочие программы, ноутбуки и планшеты без логинов и паролей.'}
                    ></Card>
                    <Card
                        icon={<Car_Auto />}
                        variant={'default'}
                        title={'Транспортным компаниям'}
                        description={'Контролируйте, кто находится за рулём, ограничивайте доступ к транспорту и снижайте риски неавторизованного управления.'}
                    ></Card>
                </div>
                <CaseOtherModels
                    title={'Также в линейке биометрических продуктов'}
                    description={'Помимо транспортного модуля Model C, KLWave предлагает решения для контроля доступа и безопасного входа в информационные системы.'}
                    modelsList={modelsList}
                ></CaseOtherModels>
                <div className={styles.buttonWrapperBiometrics}>
                    <ButtonComponent
                        isWidthGriddy
                        className={styles.caseBtn}
                        isSecondStyleUsed={true}
                        arrowOrientation={"right"}
                        onClick={handleCaseClick(ROUTER.CASES_DETAIL.children.BIOMETRICS)}
                    >
                        Подробнее о биометрических продуктах
                    </ButtonComponent>
                </div>
            </CompanyCase>
        </div>
    )
}

export default CompanyCasesSection