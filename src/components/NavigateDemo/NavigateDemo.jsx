import styles from './NavigateDemo.module.css';
import { NavLink } from 'react-router-dom';
import { ROUTER } from "@utils/router-path";

const NavigateDemo = ({ tabs }) => {
    return (
        <nav className={styles.navList}>
            {tabs.map((tab, index) => {
                const content = (
                    <>
                        <div className={styles.numberLink}>
                            {index + 1}
                        </div>
                        {tab.name}
                    </>
                );

                return tab.path ? (
                    <NavLink
                        key={index}
                        to={`/${tab.path}`}
                        className={({ isActive }) =>
                            `${styles.navItem} ${isActive ? styles.active : ''}`
                        }
                    >
                        {content}
                    </NavLink>
                ) : (
                    <div
                        key={index}
                        className={styles.navItem}
                    >
                        {content}
                    </div>
                );
            })}
        </nav>
    );
};

export default NavigateDemo;
