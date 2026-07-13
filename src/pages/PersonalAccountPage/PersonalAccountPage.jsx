import styles from './PersonalAccountPage.module.css';
import Input from '@components/Input/Input';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import DropDownMenu from '@components/DropDownMenu/DropDownMenu';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import { fetchProfile, patchProfile } from '@utils/api';
import { ROUTER } from '@utils/router-path';

import { ReactComponent as CopyIcon } from "@assets/icons/Copy.svg";
import { ReactComponent as PhoneIcon } from "@assets/icons/Phone.svg";
import { ReactComponent as HideIcon } from "@assets/icons/Hide.svg";

const splitName = (fullName) => {
    const parts = (fullName || '').trim().split(/\s+/);
    return {
        firstName: parts[0] || '',
        lastName: parts.slice(1).join(' ') || '',
    };
};

const joinName = (firstName, lastName) =>
    [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');

/**
 * Страница профиля — данные из GET/PATCH /api/profile.
 */
const PersonalAccountPage = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, logout, updateUser } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
    });
    const [draft, setDraft] = useState(form);

    const menuItems = [
        {
            label: 'Редактировать данные',
            onClick: () => {
                setDraft(form);
                setIsEditing(true);
                setIsMenuOpen(false);
            },
        },
        {
            label: 'Выйти из профиля',
            onClick: async () => {
                await logout();
                navigate(`/${ROUTER.REGISTER.path}`);
            },
        },
    ];

    useEffect(() => {
        if (!isAuthenticated) {
            navigate(`/${ROUTER.REGISTER.path}`);
            return;
        }

        (async () => {
            try {
                const data = await fetchProfile();
                const { firstName, lastName } = splitName(data.user.name);
                const next = {
                    firstName,
                    lastName,
                    email: data.user.email || '',
                    phone: data.user.phone || '',
                };
                setForm(next);
                setDraft(next);
                updateUser(data.user);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Ошибка загрузки профиля');
            } finally {
                setLoading(false);
            }
        })();
    }, [isAuthenticated, navigate, updateUser]);

    const userName = joinName(form.firstName, form.lastName) || user?.email || '';
    const profilePhoto = '';
    const initials = userName
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    const handleSave = async () => {
        try {
            const data = await patchProfile({
                name: joinName(draft.firstName, draft.lastName),
                phone: draft.phone,
            });
            const { firstName, lastName } = splitName(data.user.name);
            const next = {
                firstName,
                lastName,
                email: data.user.email,
                phone: data.user.phone || '',
            };
            setForm(next);
            setDraft(next);
            updateUser(data.user);
            setIsEditing(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Не удалось сохранить');
        }
    };

    if (loading) {
        return (
            <div className={styles.personalAccountPage}>
                <p>Загрузка профиля…</p>
            </div>
        );
    }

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
                {error && <p style={{ color: '#d32f2f' }}>{error}</p>}
                <form className={styles.formContainer} onSubmit={(e) => e.preventDefault()}>
                    <Input
                        type='text'
                        label='Имя'
                        value={isEditing ? draft.firstName : form.firstName}
                        onChange={(e) => setDraft((p) => ({ ...p, firstName: e.target.value }))}
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                    />
                    <Input
                        type='text'
                        label='Фамилия'
                        value={isEditing ? draft.lastName : form.lastName}
                        onChange={(e) => setDraft((p) => ({ ...p, lastName: e.target.value }))}
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                    />
                    <Input
                        type='email'
                        label='Почта'
                        value={form.email}
                        readOnly
                        labelClassName={styles.customLabel}
                        icon={<CopyIcon />}
                    />
                    <Input
                        label='Телефон'
                        value={isEditing ? draft.phone : form.phone}
                        onChange={(e) => setDraft((p) => ({ ...p, phone: e.target.value }))}
                        readOnly={!isEditing}
                        labelClassName={styles.customLabel}
                        className={isEditing ? styles.editableInput : ''}
                        icon={<PhoneIcon />}
                        placeholder='Добавить номер телефона'
                    />
                    <Input
                        type='password'
                        label='Пароль'
                        value='••••••••'
                        readOnly
                        labelClassName={styles.customLabel}
                        icon={<HideIcon />}
                    />
                </form>
                {isEditing && (
                    <div className={styles.containerButton}>
                        <ButtonComponent
                            isWidthGriddy={true}
                            size='sm'
                            isContentCentered={true}
                            onClick={() => {
                                setDraft(form);
                                setIsEditing(false);
                            }}
                        >
                            Отменить
                        </ButtonComponent>
                        <ButtonComponent
                            isWidthGriddy={true}
                            size='sm'
                            isContentCentered={true}
                            isSecondStyleUsed={true}
                            onClick={handleSave}
                        >
                            Сохранить
                        </ButtonComponent>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PersonalAccountPage;
