import styles from "../CalculateCostPage.module.css";
import { STEPS_DATA, SOLUTION_TYPES } from "../briefData";
import { formatPrice } from "../utils/formatPrice";
import { ReactComponent as LockSvg } from "@assets/icons/Lock_Little.svg";
import { ReactComponent as TrashSvg } from "@assets/icons/Trash_Full.svg";

const SummaryStep = ({ selections, onRemove }) => {
    const sol = selections.step1
        ? SOLUTION_TYPES[
              STEPS_DATA[0].options.find((o) => o.id === selections.step1)?.solutionType
          ]
        : null;

    const basePrice = sol ? sol.basePrice : 0;

    const s4opt = selections.step4
        ? STEPS_DATA[3].options.find((o) => o.id === selections.step4)
        : null;
    const s5opt = selections.step5
        ? STEPS_DATA[4].options.find((o) => o.id === selections.step5)
        : null;
    const s6opt = selections.step6
        ? STEPS_DATA[5].options.find((o) => o.id === selections.step6)
        : null;

    const step2Extras = STEPS_DATA[1].options.filter(
        (o) => !o.included && selections.step2.includes(o.id),
    );
    const step3Extras = STEPS_DATA[2].options.filter(
        (o) => !o.included && selections.step3.includes(o.id),
    );

    const step2Items = step2Extras.map((o) => ({
        label: o.optionLabel || o.title,
        price: o.price,
        locked: false,
        key: "step2",
        optId: o.id,
    }));
    const step3Items = step3Extras.map((o) => ({
        label: o.optionLabel || o.title,
        price: o.price,
        locked: false,
        key: "step3",
        optId: o.id,
    }));

    const designItems =
        s5opt && !s5opt.included
            ? [{ label: s5opt.optionLabel || s5opt.title, price: s5opt.price, locked: false, key: "step5" }]
            : null;

    const platformItems = s4opt
        ? [{ label: s4opt.includedLabel, price: s4opt.id === "max" ? null : s4opt.price, locked: false, key: "step4" }]
        : null;

    const rows = [
        {
            category: "Тип решения + базовые функции",
            items: [{ label: sol?.label, price: basePrice, locked: true, isBase: true }],
        },
        step2Items.length > 0 ? { category: "Основные функции", items: step2Items } : null,
        step3Items.length > 0 ? { category: "Передача данных", items: step3Items } : null,
        platformItems ? { category: "Платформа", items: platformItems } : null,
        designItems ? { category: "Дизайн", items: designItems } : null,
        s6opt && s6opt.multiplier !== 1
            ? {
                  category: "Скорость работы",
                  items: [{ label: s6opt.optionLabel, badge: s6opt.badge, price: null, locked: false, key: "step6" }],
              }
            : null,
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

export default SummaryStep;
