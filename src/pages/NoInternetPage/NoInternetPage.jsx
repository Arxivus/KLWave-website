import styles from './NoInternetPage.module.css';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import { useState, useEffect } from "react";

import { ReactComponent as NoConnection } from "@assets/icons/No_Connection.svg";

const NoInternetPage = ({ children }) => {
    const [isOnline, setOnline] = useState(true);

    useEffect(() => {
        setOnline(navigator.onLine);

        const handleOnline  = () => setOnline(true);
        const handleOffline = () => setOnline(false);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    const handleRefresh = () => {
        if (isOnline) {
            window.location.reload();
        }
    };

    if(isOnline){
        return(
            children
        )
    } else {
        return (
            <div className={styles.noInternetPage}>
                <div className={styles.noInternetDecoration}>
                    <h1 className={styles.errorCode}>НЕТ ПОДКЛЮЧЕНИЯ</h1>
                    <div className={styles.messageContainer}>
                        <h3 className={styles.titleMessage}>Не удалось загрузить страницу</h3>
                        <p className={styles.textMessage}>
                            Проверьте подключение к сети и повторите попытку
                        </p>
                    </div>
                    <div className={styles.containerButton}>
                        <ButtonComponent
                            size='sm'
                            isContentCentered={true}
                            isSecondStyleUsed={true}
                            onClick={handleRefresh}
                        >
                            Обновить страницу
                        </ButtonComponent>
                    </div>
                </div>
    
                <NoConnection className={styles.noConnectionImage} />
            </div>
        )
    }
}

export default NoInternetPage