import styles from './Layout.module.css'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from "react-router";
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Layout = () => {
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
            <Header></Header>
            <main>
                <div className='container'>
                    <Outlet />
                </div>
            </main>
            <Footer></Footer>
        </div>
    )
}

export default Layout