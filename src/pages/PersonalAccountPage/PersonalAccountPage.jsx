import styles from './PersonalAccountPage.module.css';
import Input from '@components/Input/Input';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import DropDownMenu from '@components/DropDownMenu/DropDownMenu';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { ReactComponent as CopyIcon } from "@assets/icons/Copy.svg";
import { ReactComponent as PhoneIcon } from "@assets/icons/Phone.svg";
import { ReactComponent as HideIcon } from "@assets/icons/Hide.svg";

const PersonalAccountPage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const menuItems = [
        {
            label: 'Редактировать данные',
            onClick: () => {
                setIsEditing(!isEditing);
                setIsMenuOpen(false);
            }
        },
        {
            label: 'Выйти из профиля',
            onClick: () => console.log('Выход')
        }
    ];

    const {
        register,
        handleSubmit,
    } = useForm({
        defaultValues: {
            firstName: 'Артём',
            lastName: 'Конышев',
            email: 'example@gmail.com',
            phone: '',
            password: '1234qwerty'
        }
    });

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
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                    />
                    <Input 
                        type='text'
                        label='Фамилия'
                        value={lastName}
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                    />
                    <Input 
                        type='email'
                        label='Почта'
                        value={email}
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                        icon={<CopyIcon />}
                    />
                    <Input 
                        label='Телефон'
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                        icon={<PhoneIcon />}
                        placeholder='Добавить номер телефона'
                    />
                    <Input 
                        type='password'
                        label='Пароль'
                        value={password}
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                        icon={<HideIcon />}
                    />
                </form>
                {isEditing && (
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
                )}
            </div>
        </div>
    )
}

export default PersonalAccountPage
