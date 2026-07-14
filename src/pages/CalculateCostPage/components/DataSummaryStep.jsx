import styles from "../CalculateCostPage.module.css";
import { DATA_BRANCH_STEPS } from "../briefData";
import { formatPrice } from "../utils/formatPrice";
import { ReactComponent as LockSvg } from "@assets/icons/Lock_Little.svg";
import { ReactComponent as TrashSvg } from "@assets/icons/Trash_Full.svg";

const DataSummaryStep = ({ selections, onRemove }) => {
    const basePrice = 2000000;

    const srcOpt = selections.data_source
        ? DATA_BRANCH_STEPS[0].options.find((o) => o.id === selections.data_source)
        : null;
    const formatExtras = DATA_BRANCH_STEPS[1].options.filter(
        (o) => !o.included && selections.data_formats.includes(o.id),
    );
    const analysisExtras = DATA_BRANCH_STEPS[2].options.filter(
        (o) => !o.included && selections.data_analysis.includes(o.id),
    );
    const userExtras = DATA_BRANCH_STEPS[3].options.filter(
        (o) => !o.included && selections.data_users.includes(o.id),
    );
    const designOpt = selections.data_design
        ? DATA_BRANCH_STEPS[4].options.find((o) => o.id === selections.data_design)
        : null;
    const extrasSelected = DATA_BRANCH_STEPS[5].options.filter(
        (o) => !o.included && selections.data_extras.includes(o.id),
    );
    const timelineOpt = selections.data_timeline
        ? DATA_BRANCH_STEPS[6].options.find((o) => o.id === selections.data_timeline)
        : null;

    const formatItems = formatExtras.map((o) => ({
        label: o.optionLabel,
        price: o.price,
        locked: false,
        key: "data_formats",
        optId: o.id,
    }));
    const analysisItems = analysisExtras.map((o) => ({
        label: o.optionLabel,
        price: o.price,
        locked: false,
        key: "data_analysis",
        optId: o.id,
    }));
    const userItems = userExtras.map((o) => ({
        label: o.optionLabel,
        price: o.price,
        locked: false,
        key: "data_users",
        optId: o.id,
    }));
    const extrasItems = extrasSelected.map((o) => ({
        label: o.optionLabel || o.title,
        price: o.price,
        locked: false,
        key: "data_extras",
        optId: o.id,
    }));

    const designItems =
        designOpt && !designOpt.included
            ? [{ label: designOpt.optionLabel, price: designOpt.price, locked: false, key: "data_design" }]
            : null;
    const srcItems = srcOpt
        ? [{ label: srcOpt.optionLabel || srcOpt.title, price: srcOpt.price, locked: false, key: "data_source" }]
        : null;
    const timelineItems =
        timelineOpt && timelineOpt.multiplier !== 1
            ? [{ label: timelineOpt.optionLabel, badge: timelineOpt.badge, price: null, locked: false, key: "data_timeline" }]
            : null;

    const rows = [
        {
            category: "Тип решения + базовые функции",
            items: [{ label: "Аналитическая система", price: basePrice, locked: true, isBase: true }],
        },
        srcItems ? { category: "Источники данных", items: srcItems } : null,
        formatItems.length > 0 ? { category: "Формат данных", items: formatItems } : null,
        analysisItems.length > 0 ? { category: "Функции анализа", items: analysisItems } : null,
        userItems.length > 0 ? { category: "Пользователи системы", items: userItems } : null,
        designItems ? { category: "Дизайн", items: designItems } : null,
        extrasItems.length > 0 ? { category: "Доп. функции", items: extrasItems } : null,
        timelineItems ? { category: "Скорость работы", items: timelineItems } : null,
    ].filter(Boolean);

    return (
        <div className={styles.summaryLeft}>
            <p className={styles.summaryTableTitle}>Что вошло в расчет?</p>
            <div className={styles.summaryTable}>
                <div className={styles.summaryRows}>
                    {rows.map((row, ri) => (
                        <div key={ri} className={styles.summaryRow}>
                            <span className={styles.summaryCat}>{row.category}</span>
                            <div className={styles.summaryItems}>
                                {row.items.map((item, ii) => (
                                    <div key={ii} className={styles.summaryItem}>
                                        <span className={styles.summaryItemLabel}>{item.label}</span>
                                        {item.isBase && item.price != null && (
                                            <span className={styles.summaryItemPrice}>
                                                ≈ {formatPrice(item.price)}
                                            </span>
                                        )}
                                        {!item.isBase && item.price != null && item.price > 0 && (
                                            <span className={styles.summaryItemPrice}>
                                                + {formatPrice(item.price)}
                                            </span>
                                        )}
                                        {item.badge && (
                                            <span className={`${styles.listBadgePrimary} ${styles.listBadge}`}>
                                                {item.badge}
                                            </span>
                                        )}
                                        <div className={styles.summaryActionIcon}>
                                            {item.locked ? (
                                                <LockSvg className={styles.lockIcon} />
                                            ) : (
                                                <button
                                                    className={styles.trashBtn}
                                                    onClick={() => onRemove(item.key, item.optId)}
                                                    type="button"
                                                >
                                                    <TrashSvg className={styles.trashIcon} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DataSummaryStep;
