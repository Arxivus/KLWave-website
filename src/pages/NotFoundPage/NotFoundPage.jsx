import styles from './NotFoundPage.module.css';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import { useNavigate } from "react-router";
import { ROUTER } from "@utils/router-path";

import { ReactComponent as Tumbleweed } from "@assets/icons/Tumbleweed.svg";

const NotFoundPage = () => {
    const navigate = useNavigate();

    const handleCaseClick = (url='') => {
        return () => {
            navigate(`/${url}`);
        };
    };

    return (
        <div className={styles.notFoundPage}>
            <div className={styles.notFoundDecoration}>
                <h1 className={styles.errorCode}>404</h1>
                <div className={styles.messageContainer}>
                    <h3 className={styles.titleMessage}>Такой страницы не существует</h3>
                    <p className={styles.textMessage}>
                        Возможно, страница была перемещена, удалена или ссылка указана некорректно
                    </p>
                </div>
                <div className={styles.containerButton}>
                    <ButtonComponent
                        size='sm'
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        onClick={handleCaseClick()}
                    >
                        На главную
                    </ButtonComponent>
                    <ButtonComponent
                        size='sm'
                        isContentCentered={true}
                        onClick={handleCaseClick(ROUTER.INDEX.children.SERVICES)}
                    >
                        Смотреть услуги
                    </ButtonComponent>
                </div>
            </div>

            <div className={styles.bottomDecoration}>
                <Tumbleweed className={styles.tumbleweed} />
                <div className={styles.divider}></div>
            </div>
        </div>
    )
}

export default NotFoundPage