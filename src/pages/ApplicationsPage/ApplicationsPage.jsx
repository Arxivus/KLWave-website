import styles from './ApplicationsPage.module.css';
import { useEffect, useState } from 'react';
import { fetchApplications } from '@utils/api';

const STATUS_LABELS = {
    NEW: 'Новая',
    IN_REVIEW: 'На рассмотрении',
    IN_PROGRESS: 'В работе',
    COMPLETED: 'Завершена',
    CANCELLED: 'Отменена',
};

const formatDate = (iso) => {
    try {
        return new Date(iso).toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    } catch {
        return iso;
    }
};

const formatPrice = (n) =>
    n != null ? `${Number(n).toLocaleString('ru-RU')} ₽` : '—';

/**
 * Страница «Мои заявки» — список заявок пользователя из API.
 */
const ApplicationsPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        (async () => {
            try {
                const data = await fetchApplications();
                setItems(data.items || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Ошибка загрузки');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    if (loading) {
        return (
            <div className={styles.applicationsPage}>
                <p className={styles.stateText}>Загрузка заявок…</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.applicationsPage}>
                <p className={styles.errorText}>{error}</p>
            </div>
        );
    }

    return (
        <div className={styles.applicationsPage}>
            <h2 className={styles.title}>Мои заявки</h2>

            {items.length === 0 ? (
                <p className={styles.stateText}>У вас пока нет заявок</p>
            ) : (
                <ul className={styles.list}>
                    {items.map((app) => (
                        <li key={app.id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className={styles.cardId}>№ {app.id}</span>
                                <span className={styles.status}>
                                    {STATUS_LABELS[app.status] || app.status}
                                </span>
                            </div>
                            <p className={styles.cardDate}>{formatDate(app.createdAt)}</p>
                            {app.calculatedCost != null && (
                                <p className={styles.cardCost}>
                                    Оценка: {formatPrice(app.calculatedCost)}
                                </p>
                            )}
                            {app.comment && (
                                <p className={styles.cardComment}>{app.comment}</p>
                            )}
                            {app.calculatorBrief && (
                                <p className={styles.cardBrief}>
                                    Задача #{app.calculatorBrief.taskIndex}
                                    {app.calculatorBrief.selectedOptions?.flat?.().length
                                        ? `: ${app.calculatorBrief.selectedOptions.flat().join(", ")}`
                                        : ""}
                                </p>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ApplicationsPage;
