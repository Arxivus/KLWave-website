import styles from "./CompanyCasesPage.module.css";
import ZolotoyImg from "@assets/images/zolotoy.png";
import LogisticImg from "@assets/images/logistic.png";
import BiometricsImg from "@assets/images/biometrics.png";
import CompanyCase from "@components/CompanyCase/CompanyCase";
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

const CompanyCasesPage = () => {
    const navigate = useNavigate();

    const handleCaseClick = (url) => {
        return () => {
            navigate(`/${ROUTER.CASES_DETAIL.path}/${url}`);
        };
    };

    return (
        <div className={styles.casesSection}>
            <h2>Наши кейсы</h2>
            <CompanyCase
                caseImageUrl={ZolotoyImg}
                caseTitle={"Аналитическая система для ТРЦ «Золотой»"}
                caseDescr={
                    "KLWave помогла заказчику увидеть реальную картину по бюджету, подрядчикам, сметам, актам КС-2 и оплатам. Вместо разрозненных файлов и ручного контроля компания получила единый аналитический контур, который показывает отклонения, риски переплат и открытые обязательства. После внедрения аналитической системы, компании удалось сэкономить 50 млн рублей за год."
                }
                aboutClientText={
                    "ТРЦ «Золотой» — новая визитная карточка Екатеринбурга. Это крупнейший в России, за пределами Москвы, суперрегиональный торгово-развлекательный центр, интегрированный в транспортную систему города."
                }
                onClick={handleCaseClick(ROUTER.CASES_DETAIL.children.ANALYSIS)}
            />
            <CompanyCase
                caseImageUrl={LogisticImg}
                caseTitle={"Мини-приложение для логистической компании"}
                caseDescr={
                    "KLWave разработала мини-приложение, которое упростило подачу заявок на логистические услуги. Вместо заявок по электронной почте и телефону компания получила удобный цифровой канал, где клиенты могут быстро оставить заявку, а сотрудники — оперативно её обработать."
                }
                aboutClientText={
                    "Транспортная компания работает на рынке грузоперевозок с 2002 года. Более 20 лет мы успешно доставляем грузы по России, в страны СНГ и дальнего зарубежья. Широкая география присутствия включает Москву, Санкт-Петербург, Тюмень, Екатеринбург, Сургут, Нижневартовск, Новый Уренгой, Челябинск, Пермь и другие города, что делает их услуги доступными по всей стране."
                }
                onClick={handleCaseClick(ROUTER.CASES_DETAIL.children.LOGISTIC)}
            />
            <CompanyCase
                caseImageUrl={BiometricsImg}
                caseTitle={"Model C — биометрический модуль для транспорта"}
                caseDescr={
                    "KLWave разрабатывает физические биометрические модули для контроля доступа, транспорта и входа в информационные системы. Такие решения помогают компаниям подтверждать личность пользователя без паролей, пропусков и ручной проверки, снижать риски несанкционированного доступа и автоматизировать процессы безопасности."
                }
                aboutClientText={
                    "Model C — это физический биометрический модуль, который устанавливается в транспортное средство, который может передавать данные в существующие системы компании."
                }
                onClick={handleCaseClick(ROUTER.CASES_DETAIL.children.BIOMETRICS)}
            />
        </div>
    );
};

export default CompanyCasesPage;
