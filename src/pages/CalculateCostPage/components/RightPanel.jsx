import styles from "../CalculateCostPage.module.css";
import {
    STEPS_DATA,
    ACCESS_CONTROL_STEPS,
    DATA_BRANCH_STEPS,
    SOLUTION_TYPES,
    BASE_INCLUDED,
    DATA_BASE_INCLUDED,
} from "../briefData";
import { computeAdditionalOptions } from "../utils/computePrice";
import { formatPrice } from "../utils/formatPrice";
import { ReactComponent as CircleCheckSvg } from "@assets/icons/Circle_Check.svg";
import { ReactComponent as InfoSvg } from "@assets/icons/Info.svg";

const RightPanel = ({ step, selections, price }) => {
    const sol = selections.step1
        ? SOLUTION_TYPES[
              STEPS_DATA[0].options.find((o) => o.id === selections.step1)?.solutionType
          ]
        : null;

    // Access control path
    if (selections.step1 === "access") {
        const acModelOpt = selections.ac_model
            ? ACCESS_CONTROL_STEPS[0].options.find((o) => o.id === selections.ac_model)
            : null;
        const acModelPrice = acModelOpt?.price ?? 0;

        if (step === 1) {
            return (
                <div className={styles.rightPanel}>
                    <div className={styles.panelPriceBlock}>
                        <p className={styles.panelPriceLabel}>Предварительная стоимость</p>
                        <p className={styles.panelPrice}>
                            <span className={styles.panelPriceNum}>0 ₽</span>
                        </p>
                    </div>
                    <p className={styles.panelPromptText}>
                        Нажмите «Продолжить» и выберите модель модуля, чтобы начать расчёт
                    </p>
                    <p className={styles.panelInfoText}>
                        <InfoSvg className={styles.infoIcon} />
                        Точная стоимость будет известна после получения обратной связи от компании
                    </p>
                </div>
            );
        }

        let acDisplayPrice = 0;
        let acSubtitleText = null;
        let acSubtitleBlue = false;

        if (step === 2 && acModelOpt) {
            acDisplayPrice = acModelPrice;
            const letter = acModelOpt.title.replace("Model ", "");
            acSubtitleText = `Это базовая стоимость модуля ${letter}`;
        } else if (step >= 3) {
            if (selections.ac_quantity_type === "single") {
                acDisplayPrice = acModelPrice;
                acSubtitleText = "Это стоимость за 1 устройство";
            } else if (selections.ac_quantity_type === "exact") {
                acDisplayPrice = acModelPrice * selections.ac_quantity;
                acSubtitleText = `Стоимость за ${selections.ac_quantity} устройств`;
            } else {
                acDisplayPrice = 0;
                acSubtitleText = "Выберите количество модулей";
                acSubtitleBlue = true;
            }
        }

        const includedLabel = acModelOpt ? `Модуль "${acModelOpt.title}"` : null;

        return (
            <div className={styles.rightPanel}>
                <div className={styles.panelPriceBlock}>
                    <p className={styles.panelPriceLabel}>Предварительная стоимость</p>
                    <p className={styles.panelPrice}>
                        <span className={styles.panelPriceNum}>
                            {acDisplayPrice > 0 ? `≈ ${formatPrice(acDisplayPrice)}` : "0 ₽"}
                        </span>
                    </p>
                    {acSubtitleText && (
                        <p className={acSubtitleBlue ? styles.panelPromptText : styles.panelPriceSub}>
                            {acSubtitleText}
                        </p>
                    )}
                </div>
                {includedLabel && (
                    <div className={styles.panelSection}>
                        <p className={styles.panelSectionTitle}>Что включено?</p>
                        <ul className={styles.panelList}>
                            <li className={styles.panelListItem}>
                                <CircleCheckSvg className={styles.panelCheckIcon} />
                                <span className={styles.panelOptLabel}>{includedLabel}</span>
                            </li>
                        </ul>
                    </div>
                )}
                <p className={styles.panelInfoText}>
                    <InfoSvg className={styles.infoIcon} />
                    Точная стоимость будет известна после получения обратной связи от компании
                </p>
            </div>
        );
    }

    // Data branch path
    if (selections.step1 === "data") {
        const dataBasePrice = 2000000;
        const priceAboveDataBase = price > dataBasePrice;
        const extraItems = [];

        if (step >= 2 && selections.data_source) {
            const opt = DATA_BRANCH_STEPS[0].options.find((o) => o.id === selections.data_source);
            if (opt) extraItems.push({ label: opt.optionLabel || opt.title });
        }
        if (step >= 3) {
            DATA_BRANCH_STEPS[1].options.forEach((opt) => {
                if (!opt.included && selections.data_formats.includes(opt.id))
                    extraItems.push({ label: opt.optionLabel || opt.title });
            });
        }
        if (step >= 4) {
            DATA_BRANCH_STEPS[2].options.forEach((opt) => {
                if (!opt.included && selections.data_analysis.includes(opt.id))
                    extraItems.push({ label: opt.optionLabel || opt.title });
            });
        }
        if (step >= 5) {
            DATA_BRANCH_STEPS[3].options.forEach((opt) => {
                if (!opt.included && selections.data_users.includes(opt.id))
                    extraItems.push({ label: opt.optionLabel || opt.title });
            });
        }
        if (step >= 6 && selections.data_design) {
            const opt = DATA_BRANCH_STEPS[4].options.find((o) => o.id === selections.data_design);
            if (opt && !opt.included) extraItems.push({ label: opt.optionLabel || opt.title });
        }
        if (step >= 7) {
            DATA_BRANCH_STEPS[5].options.forEach((opt) => {
                if (!opt.included && selections.data_extras.includes(opt.id) && opt.optionLabel)
                    extraItems.push({ label: opt.optionLabel });
            });
        }
        if (step >= 8 && selections.data_timeline) {
            const opt = DATA_BRANCH_STEPS[6].options.find((o) => o.id === selections.data_timeline);
            if (opt && opt.multiplier !== 1) extraItems.push({ label: opt.badge });
        }

        return (
            <div className={styles.rightPanel}>
                <div className={styles.panelPriceBlock}>
                    <p className={styles.panelPriceLabel}>Предварительная стоимость</p>
                    <p className={styles.panelPrice}>
                        <span className={styles.panelPriceNum}>≈ {formatPrice(price)}</span>
                    </p>
                    {!priceAboveDataBase && (
                        <p className={styles.panelPriceSub}>
                            Это начальная стоимость аналитической системы
                        </p>
                    )}
                    {priceAboveDataBase && (
                        <p className={styles.panelPriceSub}>
                            Начальная стоимость — {formatPrice(dataBasePrice)}
                        </p>
                    )}
                </div>
                <div className={styles.panelSection}>
                    <p className={styles.panelSectionTitle}>Что включено?</p>
                    <ul className={styles.panelList}>
                        {DATA_BASE_INCLUDED.map((item) => (
                            <li key={item} className={styles.panelListItem}>
                                <CircleCheckSvg className={styles.panelCheckIcon} />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                {extraItems.length > 0 && (
                    <div className={`${styles.panelSection} ${styles.panelSelectedSection}`}>
                        <p className={styles.panelSectionTitle}>Выбранные опции</p>
                        <ul className={styles.panelList}>
                            {extraItems.map((item, i) => (
                                <li key={i} className={styles.panelListItem}>
                                    <CircleCheckSvg className={styles.panelCheckIcon} />
                                    <span className={styles.panelOptLabel}>{item.label}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                <p className={styles.panelInfoText}>
                    <InfoSvg className={styles.infoIcon} />
                    Точная стоимость будет известна после получения обратной связи от компании
                </p>
            </div>
        );
    }

    // Default (mini-app / requests) path
    const additionalOptions = computeAdditionalOptions(selections);
    const basePrice = sol ? sol.basePrice : 0;
    const priceAboveBase = price > basePrice;

    return (
        <div className={styles.rightPanel}>
            <div className={styles.panelPriceBlock}>
                <p className={styles.panelPriceLabel}>Предварительная стоимость</p>
                <p className={styles.panelPrice}>
                    <span className={styles.panelPriceNum}>
                        {selections.step1 ? `≈ ${formatPrice(price)}` : formatPrice(price)}
                    </span>
                </p>
                {sol && !priceAboveBase && (
                    <p className={styles.panelPriceSub}>Это начальная стоимость {sol.name}</p>
                )}
                {sol && priceAboveBase && (
                    <p className={styles.panelPriceSub}>
                        Начальная стоимость — {formatPrice(basePrice)}
                    </p>
                )}
            </div>

            {sol && (
                <>
                    <div className={styles.panelSection}>
                        <p className={styles.panelSectionTitle}>Что включено?</p>
                        <ul className={styles.panelList}>
                            {BASE_INCLUDED.map((item) => (
                                <li key={item} className={styles.panelListItem}>
                                    <CircleCheckSvg className={styles.panelCheckIcon} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {additionalOptions.length > 0 && (
                        <div className={`${styles.panelSection} ${styles.panelSelectedSection}`}>
                            <p className={styles.panelSectionTitle}>Выбранные опции</p>
                            <ul className={styles.panelList}>
                                {additionalOptions.map((opt) => (
                                    <li key={opt.id} className={styles.panelListItem}>
                                        <CircleCheckSvg className={styles.panelCheckIcon} />
                                        <span className={styles.panelOptLabel}>{opt.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <p className={styles.panelInfoText}>
                        <InfoSvg className={styles.infoIcon} />
                        Точная стоимость будет известна после получения обратной связи от компании
                    </p>
                </>
            )}
        </div>
    );
};

export default RightPanel;
