import styles from './DemoLayout.module.css';
import Header from '@components/Header/Header';
import { Outlet } from "react-router";
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DemoLayout = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    }, [pathname]);

    return (
        <div className={styles.wrapper}>
            <Header />
            <main>
                <div className={styles.containerDemoLayout}>
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default DemoLayout