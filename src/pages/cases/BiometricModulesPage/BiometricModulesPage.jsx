import styles from './BiometricModulesPage.module.css';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

import ModelPImg from '@assets/images/Model-P.png';
import ModelMImg from '@assets/images/Model-M.png';
import ModelCImg from '@assets/images/Model-C.png';
import { ReactComponent as CircleCheck } from '@assets/icons/Circle_Check.svg';

const BiometricModulesPage = () => {
    const navigate = useNavigate();

    const handleClick = (url) => {
        return () => {
            navigate(`/${url}`);
        };
    };

    return (
        <div className={styles.biometricBlock}>
            <h2 className={styles.biometricBlockTitle}>Биометрические модули KLWave</h2>
            <p className={`${styles.text} ${styles.textBold}`}>KLWave разрабатывает биометрические модули, которые помогают компаниям подтверждать 
                личность человека без паролей, пропусков и ручной проверки. Решения подходят для офисов, 
                транспорта, корпоративных систем и других сценариев, где важно понимать, кто получает 
                доступ и имеет ли он на это право.</p>
            <div className={styles.aboutModule}>
                <h3 className={styles.aboutModuleTitle}>Что такое биометрический модуль</h3>
                <p className={`${styles.text} ${styles.textBold}`}>Проще говоря, модуль отвечает на вопрос: “Можно ли этому человеку дать доступ?”</p>
                <p className={styles.text}>Вместо карточек, паролей, пропусков или ручной проверки устройство проводит биометрическую идентификацию и 
                    передаёт результат проверки в нужный сценарий: вход в помещение, доступ к транспорту или вход в информационную систему.</p>
            </div>
            <ul className={`${styles.biometricCards}`}>
                <li className={`${styles.biometricCard}`}>
                    <div className={`${styles.columnLeft}`}>
                        <div className={`${styles.containerImage}`}>
                            <img src={ModelPImg} className={`${styles.imageModelP}`} />
                        </div>
                        <ButtonComponent
                            className={styles.cardBtn}
                            isSecondStyleUsed={true}
                            isContentCentered={true}
                            isWidthGriddy={true}
                            size='sm'
                        >
                            Узнать стоимость
                        </ButtonComponent>
                    </div>
                    <div className={`${styles.columnRight}`}>
                        <h3 className={styles.cardTitle}>Model P — контроль доступа</h3>
                        <div className={styles.aboutCard}>
                            <p className={`${styles.text} ${styles.textBold}`}>Model P помогает автоматизировать идентификацию людей при входе в офисы, 
                                здания, сервисные зоны или при удалённой проверке личности.</p>
                            <p className={`${styles.text} ${styles.textGray}`}>Модуль подходит для компаний, которым важно быстро и безопасно подтверждать личность 
                                клиента или сотрудника без оператора и лишней ручной проверки.</p>
                        </div>

                        <ul className={styles.benefitsCard}>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Автоматическая проверка личности через государственную систему (ЕСИА) без ручной сверки документов</p>
                            </li>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Снижение рисков утечки персональных данных</p>
                            </li>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Стабильно работает при разном уровне освещения: от полной темноты до яркого света</p>
                            </li>
                        </ul>
                    </div>
                </li>

                <li className={`${styles.biometricCard}`}>
                    <div className={`${styles.columnLeft}`}>
                        <div className={`${styles.containerImage}`}>
                            <img src={ModelCImg} className={`${styles.imageModelC}`} />
                        </div>
                        <ButtonComponent
                            className={styles.cardBtn}
                            isSecondStyleUsed={true}
                            isContentCentered={true}
                            isWidthGriddy={true}
                            size='sm'
                        >
                            Узнать стоимость
                        </ButtonComponent>
                    </div>
                    <div className={`${styles.columnRight}`}>
                        <h3 className={styles.cardTitle}>Model C — транспорт</h3>
                        <div className={styles.aboutCard}>
                            <p className={`${styles.text} ${styles.textBold}`}>Model C устанавливается в транспортное средство и помогает контролировать, кто находится за рулём.</p>
                            <p className={`${styles.text} ${styles.textGray}`}>Модуль подходит для транспортных компаний, автопарков, логистики, общественного и коммерческого транспорта.</p>
                        </div>

                        <ul className={styles.benefitsCard}>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Авторизация водителей</p>
                            </li>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Контроль и ограничение рабочего времени</p>
                            </li>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Передача информации в интеллектуальную транспортную систему (ИТС)</p>
                            </li>
                        </ul>
                    </div>
                </li>

                <li className={`${styles.biometricCard}`}>
                    <div className={`${styles.columnLeft}`}>
                        <div className={`${styles.containerImage}`}>
                            <img src={ModelMImg} className={`${styles.imageModelM}`} />
                        </div>
                        <ButtonComponent
                            className={styles.cardBtn}
                            isSecondStyleUsed={true}
                            isContentCentered={true}
                            isWidthGriddy={true}
                            size='sm'
                        >
                            Узнать стоимость
                        </ButtonComponent>
                    </div>
                    <div className={`${styles.columnRight}`}>
                        <h3 className={styles.cardTitle}>Model M — вход в информационные системы</h3>
                        <div className={styles.aboutCard}>
                            <p className={`${styles.text} ${styles.textBold}`}>Model M помогает сотрудникам безопасно входить в 
                                корпоративные программы, ноутбуки, планшеты и компьютеры без использования логина и пароля.</p>
                            <p className={`${styles.text} ${styles.textGray}`} >Модуль подходит компаниям, где важно контролировать доступ к 
                                внутренним системам и фиксировать события входа.</p>
                        </div>

                        <ul className={styles.benefitsCard}>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Снижение риска неправомерных действий</p>
                            </li>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Удобство входа во внутренние системы</p>
                            </li>
                            <li>
                                <CircleCheck className={styles.icon} />
                                <p>Идентификация через планшеты, ноутбуки и компьютеры</p>
                            </li>
                        </ul>
                    </div>
                </li>
            </ul>

            <div className={`${styles.services}`}>
                <h3 className={styles.servicesTitle}>Наши услуги</h3>
                <p className={`${styles.textServices} ${styles.textBold}  ${styles.textGray}`}>В этом разделе вы сможете ознакомиться со всем списком услуг, 
                    которые мы предоставляем. А также рассчитать примерную стоимость решения конкретно под ваши задачи</p>
                <ButtonComponent
                    isContentCentered={true}
                    size='sm'
                    onClick={handleClick(ROUTER.INDEX.children.SERVICES)}
                >
                    Перейти к списку услуг
                </ButtonComponent>
            </div>
        </div>
    )
}


export default BiometricModulesPage