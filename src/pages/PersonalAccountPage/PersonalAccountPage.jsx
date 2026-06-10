import styles from './PersonalAccountPage.module.css';
import Input from '@components/Input/Input';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import DropDownMenu from '@components/DropDownMenu/DropDownMenu';
import { useState } from 'react';

import { ReactComponent as CopyIcon } from "@assets/icons/Copy.svg";
import { ReactComponent as PhoneIcon } from "@assets/icons/Phone.svg";
import { ReactComponent as HideIcon } from "@assets/icons/Hide.svg";

const PersonalAccountPage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuItems = [
        {
            label: 'Редактировать данные',
            onClick: () => console.log('Редактировать')
        },
        {
            label: 'Выйти из профиля',
            onClick: () => console.log('Выход')
        }
    ];

    const userName = 'Артём Конышев';
    const email = 'example@gmail.com';
    const password = '1234qwerty';
    const [firstName, lastName] = userName.split(' ');
    const profilePhoto = '';
    const initials = userName
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase();

    return (
        <div className={styles.personalAccountPage}>
            <div className={styles.profileHeader}>
                <p className={styles.userName}>{userName}</p>
                <div className={styles.profilePhotoWrapper}>
                    {profilePhoto ? (
                        <img
                            src={profilePhoto}
                            alt='Фото профиля'
                            className={`${styles.profilePhoto} ${isMenuOpen ? styles.menuOpen : ''}`} 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        />
                    ) : (
                        <div 
                            className={`${styles.profilePhoto} ${styles.profileFallback} ${isMenuOpen ? styles.menuOpen : ''}`} 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {initials}
                        </div>
                    )}

                    {isMenuOpen && <DropDownMenu items={menuItems} />}
                </div>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.personalInfo}>
                <h2 className={styles.title}>Мои данные</h2>
                <form className={styles.formContainer}>
                    <Input 
                        type='text'
                        label='Имя'
                        value={firstName}
                        readOnly={true}
                        labelClassName={styles.customLabel}
                    />
                    <Input 
                        type='text'
                        label='Фамилия'
                        value={lastName}
                        readOnly={true}
                        labelClassName={styles.customLabel}
                    />
                    <Input 
                        type='email'
                        label='Почта'
                        value={email}
                        readOnly={true}
                        labelClassName={styles.customLabel}
                        icon={<CopyIcon />}
                    />
                    <Input 
                        label='Телефон'
                        readOnly={true}
                        labelClassName={styles.customLabel}
                        icon={<PhoneIcon />}
                        placeholder='Добавить номер телефона'
                    />
                    <Input 
                        type='password'
                        label='Пароль'
                        value={password}
                        readOnly={true}
                        labelClassName={styles.customLabel}
                        icon={<HideIcon />}
                    />
                </form>
                <div className={styles.containerButton}>
                    <ButtonComponent
                        isWidthGriddy={true}
                        size='sm'
                        isContentCentered={true}
                    >
                        Отменить
                    </ButtonComponent>
                    <ButtonComponent
                        isWidthGriddy={true}
                        size='sm'
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                    >
                        Сохранить
                    </ButtonComponent>
                </div>
            </div>
        </div>
    )
}

export default PersonalAccountPage
