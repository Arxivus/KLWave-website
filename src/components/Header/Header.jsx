import styles from './Header.module.css'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import { ReactComponent as Login } from '@assets/icons/Login.svg'
import { ReactComponent as LoginBtn } from '@assets/icons/LoginBtn.svg'
import { ROUTER } from "@utils/router-path";
import { useState } from 'react';
import DropDownMenu from '@components/DropDownMenu/DropDownMenu';
import { useAuth } from '@context/AuthContext';

const matchesPathSegment = (pathname, segment) => {
    const prefix = segment.startsWith('/') ? segment : `/${segment}`;

    return pathname === prefix || pathname.startsWith(`${prefix}/`);
};

const isTabActive = (tab, { pathname }) => {
    if (matchesPathSegment(pathname, tab.path)) {
        return true;
    }
    return (tab.alsoActiveOn ?? []).some((segment) =>
        matchesPathSegment(pathname, segment),
    );
};

export const tabs = [
    { name: 'Главная', path: ROUTER.INDEX.path },
    { name: 'Рассчитать стоимость', path: ROUTER.INDEX.children.CALCULATE_COST },
    {
        name: 'Кейсы',
        path: ROUTER.INDEX.children.CASES,
        alsoActiveOn: [ROUTER.CASES_DETAIL.path, ROUTER.DEMO.path],
    },
    { name: 'Услуги', path: ROUTER.INDEX.children.SERVICES },
    { name: 'О компании', path: ROUTER.INDEX.children.ABOUT_COMPANY },
    { name: 'Контакты', path: ROUTER.INDEX.children.CONTACTS },
]

const Header = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { user, isAuthenticated, logout } = useAuth();

    const userName = user?.name || user?.email || '';
    const initials = userName
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    const menuItems = [
        {
            label: 'Перейти в профиль',
            onClick: () => { navigate(`/${ROUTER.PERSONAL_ACCOUNT.path}`) }
        },
        {
            label: 'Выйти',
            onClick: async () => {
                await logout();
                navigate(`/${ROUTER.INDEX.path}`);
            }
        }
    ];

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header>
            <div className='container'>
                <div className={styles.headerContent}>
                    <svg width="174" height="26" viewBox="0 0 174 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M29.3034 25.2H24.4434L11.5914 12.24L3.59939 18V25.2H-0.000612199V1.04904e-05H3.59939V14.04L23.3634 1.04904e-05H28.6194L14.3274 10.26L29.3034 25.2ZM56.9362 25.2H32.8522V1.04904e-05H36.4522V21.6H56.9362V25.2ZM92.9036 16.128C92.9036 17.784 92.4956 19.308 91.6796 20.7C90.8636 22.068 89.7716 23.16 88.4036 23.976C87.0356 24.792 85.5116 25.2 83.8316 25.2C82.3436 25.2 80.9636 24.876 79.6916 24.228C78.4196 23.58 77.3636 22.704 76.5236 21.6C75.7076 22.704 74.6636 23.58 73.3916 24.228C72.1196 24.876 70.7396 25.2 69.2516 25.2C67.5956 25.2 66.0716 24.792 64.6796 23.976C63.3116 23.16 62.2196 22.068 61.4036 20.7C60.5876 19.308 60.1796 17.784 60.1796 16.128V1.04904e-05H63.7796V16.128C63.7796 17.136 64.0196 18.06 64.4996 18.9C65.0036 19.716 65.6636 20.376 66.4796 20.88C67.3196 21.36 68.2436 21.6 69.2516 21.6C70.2356 21.6 71.1356 21.372 71.9516 20.916C72.7676 20.436 73.4156 19.8 73.8956 19.008C74.3996 18.216 74.6756 17.34 74.7236 16.38V1.04904e-05H78.3596V16.128C78.3596 17.136 78.5996 18.06 79.0796 18.9C79.5836 19.716 80.2436 20.376 81.0596 20.88C81.8996 21.36 82.8236 21.6 83.8316 21.6C84.8396 21.6 85.7516 21.36 86.5676 20.88C87.4076 20.376 88.0676 19.716 88.5476 18.9C89.0516 18.06 89.3036 17.136 89.3036 16.128V1.04904e-05H92.9036V16.128ZM121.297 25.2H117.697V19.764H103.837V16.092H117.697V8.96401H108.337C107.161 8.96401 106.093 9.25201 105.133 9.82801C104.173 10.404 103.405 11.172 102.829 12.132C102.253 13.068 101.965 14.124 101.965 15.3V25.2H98.3292V15.3C98.3292 13.932 98.5812 12.648 99.0852 11.448C99.6132 10.224 100.333 9.15601 101.245 8.24401C102.181 7.33201 103.249 6.62401 104.449 6.12001C105.673 5.59201 106.969 5.32801 108.337 5.32801H121.297V25.2ZM149.501 5.40001L139.385 25.2H135.281L125.093 5.40001H129.197L137.333 21.204L145.433 5.40001H149.501ZM173.949 25.2H153.285V5.32801H173.949V8.96401H156.921V21.564H173.949V25.2ZM171.645 16.992H158.613V13.356H171.645V16.992Z" fill="url(#paint0_linear_2361_5796)" />
                        <defs>
                            <linearGradient id="paint0_linear_2361_5796" x1="175.656" y1="2.20001" x2="-3.34376" y2="25.2" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#50C4F1" />
                                <stop offset="1" stop-color="#174BF9" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <nav className={styles.navList}>
                        {
                            tabs.map((tab, index) => (
                                <NavLink
                                    to={`/${tab.path}`}
                                    key={index}
                                    className={
                                        isTabActive(tab, { pathname })
                                            ? `${styles.navItem} ${styles.navItemActive}`
                                            : styles.navItem
                                    }
                                >
                                    {tab.name}
                                </NavLink>
                            ))
                        }
                    </nav>
                    {isAuthenticated ? (
                        <div className={styles.profileWrapper}>
                            <div 
                                className={`${styles.profilePhoto} ${isMenuOpen ? styles.menuOpen : ''}`} 
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                {initials}
                            </div>
                            {isMenuOpen && <DropDownMenu items={menuItems} position='right' />}
                        </div>
                    ) : (
                        <ButtonComponent
                            icon={<LoginBtn/>}
                            arrowOrientation={'right'}
                            size='sm'
                            onClick={() => { navigate(`/${ROUTER.REGISTER.path}`) }}
                        >
                            Войти в сервис
                        </ButtonComponent>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Header
