import styles from './PersonalAccountLayout.module.css';

import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

import { Outlet, useLocation, useNavigate } from "react-router";
import { useEffect } from "react";
import { ROUTER } from "@utils/router-path";
import { useAuth } from "@context/AuthContext";

import { ReactComponent as LogoKLWave } from "@assets/icons/Logo_KLWave.svg";
import { ReactComponent as Settings } from "@assets/icons/Settings.svg";
import { ReactComponent as Note } from "@assets/icons/Note.svg";

const PersonalAccountLayout = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        if (!isAuthenticated) {
            navigate(`/${ROUTER.REGISTER.path}`);
        }
    }, [isAuthenticated, navigate]);

    const isProfilePage = pathname === `/${ROUTER.PERSONAL_ACCOUNT.path}`;

    const isApplicationsPage = pathname === `/${ROUTER.PERSONAL_ACCOUNT.path}/${ROUTER.PERSONAL_ACCOUNT.children.APPLICATIONS}`;

    const handleGoHome = () => {
        navigate(ROUTER.INDEX.path);
    };

    const handleGoProfile = () => {
        navigate(`/${ROUTER.PERSONAL_ACCOUNT.path}`);
    };

    const handleGoApplications = () => {
        navigate(
            `/${ROUTER.PERSONAL_ACCOUNT.path}/${ROUTER.PERSONAL_ACCOUNT.children.APPLICATIONS}`
        );
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.personalAccountLayout}>
                <aside className={styles.sidebar}>
                    <div className={styles.logoBlock}>
                        <LogoKLWave className={styles.logoIcon} />

                        <span className={styles.logoText}>
                            Личный кабинет клиента
                        </span>
                    </div>

                    <div className={styles.divider}></div>

                    <nav className={styles.nav}>
                        <ButtonComponent
                            isSecondStyleUsed={isProfilePage}
                            isWidthGriddy={true}
                            size='sm'
                            arrowOrientation='left'
                            icon={<Settings />}
                            className={`${!isProfilePage ? styles.notActive : ""} ${styles.btn}`}
                            onClick={handleGoProfile}
                        >
                            Личные данные
                        </ButtonComponent>

                        <ButtonComponent
                            isSecondStyleUsed={isApplicationsPage}
                            isWidthGriddy={true}
                            size='sm'
                            arrowOrientation='left'
                            icon={<Note />}
                            className={`${!isApplicationsPage ? styles.notActive : ""} ${styles.btn}`}
                            onClick={handleGoApplications}
                        >
                            Мои заявки
                        </ButtonComponent>
                    </nav>

                    <ButtonComponent
                        isWidthGriddy={true}
                        size='sm'
                        isContentCentered={true}
                        className={styles.backButton}
                        onClick={handleGoHome}
                    >
                        Вернуться на главную
                    </ButtonComponent>
                </aside>

                <div className={styles.content}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default PersonalAccountLayout;