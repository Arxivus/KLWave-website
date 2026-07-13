import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./CalculateCostPage.module.css";
import { STEPS_DATA, ACCESS_CONTROL_STEPS, SOLUTION_TYPES, BASE_INCLUDED, DATA_BASE_INCLUDED } from "./briefData";
import { ROUTER } from "@utils/router-path";
import Input from "@components/Input/Input";
import Textarea from "@components/Textarea/Textarea";
import Popup from "@components/Popup/Popup";
import {
    buildCostJsonPayload,
    buildCalculatorSummary,
} from "@utils/calculateCostPayload";
import {
    fetchCalculatedCost,
    submitFeedback,
    fetchProfile,
} from "@utils/api";
import { useAuth } from "@context/AuthContext";
import { ReactComponent as HandshakeIcon } from "@assets/icons/Handshake.svg";
import { ReactComponent as FileEditIcon } from "@assets/icons/File_Edit.svg";
import { ReactComponent as DataIcon } from "@assets/icons/Data.svg";
import { ReactComponent as UserCheckIcon } from "@assets/icons/User_Check.svg";
import { ReactComponent as FlagIcon } from "@assets/icons/Flag.svg";
import { ReactComponent as BellIcon } from "@assets/icons/Bell.svg";
import { ReactComponent as CreditCardIcon } from "@assets/icons/Credit_Card.svg";
import { ReactComponent as MailIcon } from "@assets/icons/Mail.svg";
import { ReactComponent as TableAddIcon } from "@assets/icons/Table_Add.svg";
import { ReactComponent as DesignBasicIcon } from "@assets/icons/Design_Basic.svg";
import { ReactComponent as DesignProfiIcon } from "@assets/icons/Design_Profi.svg";
import { ReactComponent as DesignEpicIcon } from "@assets/icons/Design_Epic.svg";
import { ReactComponent as CalendarCheckIcon } from "@assets/icons/Calendar_Check.svg";
import { ReactComponent as ClockIcon } from "@assets/icons/Clock.svg";
import { ReactComponent as FlashPaymentIcon } from "@assets/icons/Flash_Payment.svg";
import { ReactComponent as CircleCheckSvg } from "@assets/icons/Circle_Check.svg";
import { ReactComponent as InfoSvg } from "@assets/icons/Info.svg";
import { ReactComponent as LockSvg } from "@assets/icons/Lock_Little.svg";
import { ReactComponent as TrashSvg } from "@assets/icons/Trash_Full.svg";
import { ReactComponent as ChartBarVerticalIcon } from "@assets/icons/Chart_Bar_Vertical_1.svg";
import TgLogo from "@assets/images/tg lofo.png";
import MaxLogo from "@assets/images/Логотип_MAX.png";
import VkLogo from "@assets/images/vk logo.png";
import AllLogo from "@assets/images/messangers logo.png";
import ModelMImg from "@assets/images/Model-M.png";
import ModelCImg from "@assets/images/Model-C.png";
import ModelPImg from "@assets/images/Model-P.png";

const OPTION_ICONS = {
    File_Edit: FileEditIcon,
    Data: DataIcon,
    Chart_Bar_Vertical_1: ChartBarVerticalIcon,
    User_Check: UserCheckIcon,
    Flag: FlagIcon,
    Bell: BellIcon,
    Credit_Card: CreditCardIcon,
    Mail: MailIcon,
    Table_Add: TableAddIcon,
    Design_Basic: DesignBasicIcon,
    Design_Profi: DesignProfiIcon,
    Design_Epic: DesignEpicIcon,
    Calendar_Check: CalendarCheckIcon,
    Clock: ClockIcon,
    Flash_Payment: FlashPaymentIcon,
};

const MESSENGER_LOGOS = {
    telegram: TgLogo,
    max: MaxLogo,
    vk: VkLogo,
    all: AllLogo,
};

const TOTAL_STEPS = 7;
const STEP1_BY_SERVICE = {
    miniapp: "requests",
    analytics: "data",
    biometrics: "access",
};

const formatPrice = (n) => n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽";

const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
            d="M3 8l3.5 3.5L13 5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

// --- Price calculation ---
function computePrice(selections) {
    if (!selections.step1) return 0;

    const step1opt = STEPS_DATA[0].options.find((o) => o.id === selections.step1);
    const sol = SOLUTION_TYPES[step1opt?.solutionType];
    if (!sol) return 0;

    if (selections.step1 === "access") {
        if (!selections.ac_model) return 0;
        const modelOpt = ACCESS_CONTROL_STEPS[0].options.find(
            (o) => o.id === selections.ac_model,
        );
        const modelPrice = modelOpt?.price ?? 0;
        if (selections.ac_quantity_type === "single") return modelPrice;
        if (selections.ac_quantity_type === "exact") return modelPrice * selections.ac_quantity;
        return 0;
    }

    const { step2, step3, step5, step6 } = selections;
    let base = sol.basePrice;
    let addons = 0;

    STEPS_DATA[1].options.forEach((opt) => {
        if (!opt.included && opt.price && step2.includes(opt.id))
            addons += opt.price;
    });

    STEPS_DATA[2].options.forEach((opt) => {
        if (!opt.included && opt.price && step3.includes(opt.id))
            addons += opt.price;
    });

    const s5opt = STEPS_DATA[4].options.find((o) => o.id === step5);
    if (s5opt && !s5opt.included && s5opt.price) addons += s5opt.price;

    const s6opt = STEPS_DATA[5].options.find((o) => o.id === step6);
    const multiplier = s6opt ? s6opt.multiplier : 1;

    return Math.round((base + addons) * multiplier);
}

function computeAdditionalOptions(selections) {
    if (selections.step1 === "access") {
        const opts = [];
        if (selections.ac_model) {
            const modelOpt = ACCESS_CONTROL_STEPS[0].options.find(
                (o) => o.id === selections.ac_model,
            );
            if (modelOpt)
                opts.push({ id: "ac_model", label: modelOpt.title, price: null });
        }
        if (selections.ac_quantity_type) {
            const qtyLabel =
                selections.ac_quantity_type === "single"
                    ? "1 устройство"
                    : selections.ac_quantity_type === "exact"
                      ? `${selections.ac_quantity} устройств`
                      : "Уточняется";
            opts.push({ id: "ac_qty", label: qtyLabel, price: null });
        }
        return opts;
    }

    const { step2, step3, step4, step5, step6 } = selections;
    const opts = [];

    STEPS_DATA[1].options.forEach((opt) => {
        if (!opt.included && step2.includes(opt.id))
            opts.push({
                id: `s2_${opt.id}`,
                label: opt.optionLabel,
                price: opt.price,
                stepKey: "step2",
                optId: opt.id,
            });
    });

    STEPS_DATA[2].options.forEach((opt) => {
        if (!opt.included && step3.includes(opt.id))
            opts.push({
                id: `s3_${opt.id}`,
                label: opt.optionLabel,
                price: opt.price,
                stepKey: "step3",
                optId: opt.id,
            });
    });

    if (step4) {
        const s4opt = STEPS_DATA[3].options.find((o) => o.id === step4);
        if (s4opt && s4opt.id !== "max")
            opts.push({
                id: "s4",
                label: s4opt.includedLabel,
                price: s4opt.price,
                stepKey: "step4",
                optId: step4,
            });
    }

    if (step5) {
        const s5opt = STEPS_DATA[4].options.find((o) => o.id === step5);
        if (s5opt && !s5opt.included)
            opts.push({
                id: "s5",
                label: s5opt.optionLabel,
                price: s5opt.price,
                stepKey: "step5",
                optId: step5,
            });
    }

    if (step6) {
        const s6opt = STEPS_DATA[5].options.find((o) => o.id === step6);
        if (s6opt && s6opt.multiplier !== 1)
            opts.push({
                id: "s6",
                label: s6opt.optionLabel,
                badge: s6opt.badge,
                price: null,
                stepKey: "step6",
                optId: step6,
            });
    }

    return opts;
}

// --- Stepper ---
const Stepper = ({ current, total }) => (
    <div className={styles.stepper}>
        {Array.from({ length: total }, (_, i) => {
            const n = i + 1;
            const done = n < current;
            const active = n === current;
            return (
                <div key={n} className={styles.stepperItem}>
                    {i > 0 && (
                        <div
                            className={`${styles.stepperLine} ${done || active ? styles.stepperLineDone : ""}`}
                        />
                    )}
                    <div
                        className={`${styles.stepperDot} ${done || active ? styles.stepperDotActive : ""}`}
                    >
                        {n}
                    </div>
                </div>
            );
        })}
    </div>
);

// --- Option cards ---
const RadioCard = ({ option, selected, onChange, showHint, tall }) => {
    const isIncluded = option.included;
    const isSelected = selected === option.id;
    const Icon = option.icon ? OPTION_ICONS[option.icon] : null;

    return (
        <div className={styles.cardWrapper}>
            <button
                className={`${styles.optionCard} ${tall ? styles.optionCardTall : ""} ${isSelected ? styles.optionCardSelected : ""} ${isIncluded ? styles.optionCardIncluded : ""}`}
                onClick={() => !isIncluded && onChange(option.id)}
                type="button"
            >
                <div className={styles.cardTopRow}>
                    {Icon && (
                        <div className={styles.cardIcon}>
                            <Icon />
                        </div>
                    )}
                    <div className={styles.cardTexts}>
                        <span className={styles.cardTitle}>{option.title}</span>
                        {option.description && (
                            <span className={styles.cardDesc}>
                                {option.description}
                            </span>
                        )}
                    </div>
                    <div className={styles.cardControl}>
                        {isIncluded ? (
                            <LockSvg className={styles.lockIcon} />
                        ) : (
                            <div
                                className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                            >
                                {isSelected && (
                                    <div className={styles.radioInner} />
                                )}
                            </div>
                        )}
                    </div>
                </div>
                {isIncluded && (
                    <div className={styles.includedBadge}>Уже включено</div>
                )}
                {isSelected && option.price != null && option.price > 0 && (
                    <div className={styles.priceBadge}>
                        + {formatPrice(option.price)}
                    </div>
                )}
            </button>
            {showHint && option.hint && (
                <div className={styles.hintBar}>
                    <InfoSvg className={styles.infoIcon} />
                    Подходящий формат:&nbsp;
                    <span className={styles.hintLink}>{option.hint}</span>
                </div>
            )}
        </div>
    );
};

const CheckboxCard = ({ option, selected, onChange }) => {
    const isIncluded = option.included;
    const isSelected = isIncluded || selected.includes(option.id);
    const Icon = option.icon ? OPTION_ICONS[option.icon] : null;

    return (
        <button
            className={`${styles.optionCard} ${isSelected ? styles.optionCardSelected : ""} ${isIncluded ? styles.optionCardIncluded : ""}`}
            onClick={() => !isIncluded && onChange(option.id)}
            type="button"
        >
            <div className={styles.cardTopRow}>
                {Icon && (
                    <div className={styles.cardIcon}>
                        <Icon />
                    </div>
                )}
                <div className={styles.cardTexts}>
                    <span className={styles.cardTitle}>{option.title}</span>
                    {option.description && (
                        <span className={styles.cardDesc}>
                            {option.description}
                        </span>
                    )}
                </div>
                <div className={styles.cardControl}>
                    {isIncluded ? (
                        <LockSvg className={styles.lockIcon} />
                    ) : (
                        <div
                            className={`${styles.checkSquare} ${isSelected ? styles.checkSquareActive : ""}`}
                        >
                            {isSelected && <CheckIcon />}
                        </div>
                    )}
                </div>
            </div>
            {isIncluded && (
                <div className={styles.includedBadge}>Уже включено</div>
            )}
            {isSelected &&
                !isIncluded &&
                option.price != null &&
                option.price > 0 && (
                    <div className={styles.priceBadge}>
                        + {formatPrice(option.price)}
                    </div>
                )}
        </button>
    );
};

const MessengerCard = ({ option, selected, onChange }) => {
    const isSelected = selected === option.id;
    const logo = MESSENGER_LOGOS[option.iconType];
    return (
        <button
            className={`${styles.messengerCard} ${isSelected ? styles.messengerCardSelected : ""}`}
            onClick={() => onChange(option.id)}
            type="button"
        >
            <div className={styles.messengerCardControl}>
                <div
                    className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                >
                    {isSelected && <div className={styles.radioInner} />}
                </div>
            </div>
            <img
                src={logo}
                alt={option.title}
                className={styles.messengerLogo}
            />
            <span className={styles.messengerTitle}>{option.title}</span>
            {isSelected && option.badgeText && (
                <div className={styles.messengerBadge}>{option.badgeText}</div>
            )}
        </button>
    );
};

const ListRadioCard = ({ option, selected, onChange }) => {
    const isSelected = selected === option.id;
    const Icon = option.icon ? OPTION_ICONS[option.icon] : null;
    return (
        <button
            className={`${styles.listCard} ${isSelected ? styles.listCardSelected : ""}`}
            onClick={() => onChange(option.id)}
            type="button"
        >
            {Icon && (
                <div className={styles.listCardIcon}>
                    <Icon />
                </div>
            )}
            <div className={styles.listCardLeft}>
                <span className={styles.cardTitle}>{option.title}</span>
                <span className={styles.cardDesc}>{option.description}</span>
            </div>
            <div className={styles.listCardRight}>
                <span
                    className={`${styles.listBadge} ${option.badgeType === "primary" ? styles.listBadgePrimary : styles.listBadgeNeutral}`}
                >
                    {option.badge}
                </span>
                <div
                    className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                >
                    {isSelected && <div className={styles.radioInner} />}
                </div>
            </div>
        </button>
    );
};

const BiometricModelCard = ({ option, selected, onChange }) => {
    const isSelected = selected === option.id;
    const img = MODEL_IMAGES[option.image];
    return (
        <button
            className={`${styles.biometricCard} ${isSelected ? styles.biometricCardSelected : ""}`}
            onClick={() => onChange(option.id)}
            type="button"
        >
            {img && (
                <img
                    src={img}
                    alt={option.title}
                    className={styles.biometricCardImage}
                />
            )}
            <div className={styles.biometricCardTexts}>
                <span className={styles.biometricCardTitle}>{option.title}</span>
                <span className={styles.biometricCardDesc}>{option.description}</span>
            </div>
            <span className={`${styles.listBadge} ${styles.listBadgePrimary}`}>
                от {formatPrice(option.price)} за устройство
            </span>
            <div className={styles.cardControl}>
                <div
                    className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                >
                    {isSelected && <div className={styles.radioInner} />}
                </div>
            </div>
        </button>
    );
};

const QuantityOptionCard = ({ option, selected, onChange, quantity, onQuantityChange }) => {
    const isSelected = selected === option.id;
    return (
        <div className={styles.cardWrapper}>
            <div
                className={`${styles.optionCard} ${styles.optionCardAuto} ${isSelected ? styles.optionCardSelected : ""}`}
                onClick={() => onChange(option.id)}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") && onChange(option.id)
                }
            >
                <div className={styles.cardTopRow}>
                    <div className={styles.cardTexts}>
                        <span className={styles.cardTitle}>{option.title}</span>
                        {option.description && (
                            <span className={styles.cardDesc}>{option.description}</span>
                        )}
                    </div>
                    <div className={styles.cardControl}>
                        <div
                            className={`${styles.radioCircle} ${isSelected ? styles.radioCircleActive : ""}`}
                        >
                            {isSelected && <div className={styles.radioInner} />}
                        </div>
                    </div>
                </div>
                {option.hasCounter && (
                    <div
                        className={`${styles.quantityCounter} ${styles.quantityCounterCard}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className={styles.counterBtn}
                            onClick={(e) => {
                                e.stopPropagation();
                                onQuantityChange(Math.max(1, quantity - 1));
                            }}
                            type="button"
                        >
                            <svg width="24" height="4" viewBox="0 0 24 4" fill="none">
                                <rect width="24" height="4" rx="2" fill="#6B6E6E" />
                            </svg>
                        </button>
                        <span className={styles.counterValue}>{quantity}</span>
                        <button
                            className={styles.counterBtn}
                            onClick={(e) => {
                                e.stopPropagation();
                                onQuantityChange(Math.min(100, quantity + 1));
                            }}
                            type="button"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <rect x="0" y="10" width="24" height="4" rx="2" fill="#6B6E6E" />
                                <rect x="10" y="0" width="4" height="24" rx="2" fill="#6B6E6E" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
            {isSelected && option.hint && (
                <div className={styles.hintBar}>
                    <InfoSvg className={styles.infoIcon} />
                    {typeof option.hint === "string" ? option.hint : (
                        <>
                            {option.hint.prefix}
                            <span className={styles.hintLink}>{option.hint.highlighted}</span>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

// --- Right Panel ---
const RightPanel = ({ step, selections, price }) => {
    const sol = selections.step1
        ? SOLUTION_TYPES[
              STEPS_DATA[0].options.find((o) => o.id === selections.step1)
                  ?.solutionType
          ]
        : null;

    // --- Access control path ---
    if (selections.step1 === "access") {
        const acModelOpt = selections.ac_model
            ? ACCESS_CONTROL_STEPS[0].options.find((o) => o.id === selections.ac_model)
            : null;
        const acModelPrice = acModelOpt?.price ?? 0;

        // Step 1: zero price + blue prompt + info
        if (step === 1) {
            return (
                <div className={styles.rightPanel}>
                    <div className={styles.panelPriceBlock}>
                        <p className={styles.panelPriceLabel}>
                            Предварительная стоимость
                        </p>
                        <p className={styles.panelPrice}>
                            <span className={styles.panelPriceNum}>0 ₽</span>
                        </p>
                    </div>
                    <p className={styles.panelPromptText}>
                        Нажмите «Продолжить» и выберите модель модуля, чтобы
                        начать расчёт
                    </p>
                    <p className={styles.panelInfoText}>
                        <InfoSvg className={styles.infoIcon} />
                        Точная стоимость будет известна после получения обратной
                        связи от компании
                    </p>
                </div>
            );
        }

        // Compute display price and subtitle for steps 2+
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
                    <p className={styles.panelPriceLabel}>
                        Предварительная стоимость
                    </p>
                    <p className={styles.panelPrice}>
                        <span className={styles.panelPriceNum}>
                            {acDisplayPrice > 0
                                ? `≈ ${formatPrice(acDisplayPrice)}`
                                : "0 ₽"}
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
                    Точная стоимость будет известна после получения обратной
                    связи от компании
                </p>
            </div>
        );
    }

    // --- Default (mini-app / data) path ---
    const additionalOptions = computeAdditionalOptions(selections);
    const basePrice = sol ? sol.basePrice : 0;
    const priceAboveBase = price > basePrice;

    const messengerOpt = selections.step4
        ? STEPS_DATA[3].options.find((o) => o.id === selections.step4)
        : null;

    const baseIncluded = selections.step1 === "data" ? DATA_BASE_INCLUDED : BASE_INCLUDED;
    const includedItems = [
        ...baseIncluded,
        ...(messengerOpt ? [messengerOpt.includedLabel] : []),
    ];

    return (
        <div className={styles.rightPanel}>
            <div className={styles.panelPriceBlock}>
                <p className={styles.panelPriceLabel}>
                    Предварительная стоимость
                </p>
                <p className={styles.panelPrice}>
                    <span className={styles.panelPriceNum}>{selections.step1 ? `≈ ${formatPrice(price)}` : formatPrice(price)}</span>
                </p>
                {sol && !priceAboveBase && (
                    <p className={styles.panelPriceSub}>
                        Это начальная стоимость {sol.name}
                    </p>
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
                        <p className={styles.panelSectionTitle}>
                            Что включено?
                        </p>
                        <ul className={styles.panelList}>
                            {includedItems.map((item) => (
                                <li key={item} className={styles.panelListItem}>
                                    <CircleCheckSvg
                                        className={styles.panelCheckIcon}
                                    />
                                    {item}
                                </li>
                            ))}
                            {additionalOptions.map((opt) => (
                                <li
                                    key={opt.id}
                                    className={styles.panelListItem}
                                >
                                    <CircleCheckSvg
                                        className={styles.panelCheckIcon}
                                    />
                                    <span className={styles.panelOptLabel}>
                                        {opt.label}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <p className={styles.panelInfoText}>
                        <InfoSvg className={styles.infoIcon} />
                        Точная стоимость будет известна после получения обратной
                        связи от компании
                    </p>
                </>
            )}
        </div>
    );
};

// --- Summary step (mini-app / data-platform) ---
const SummaryStep = ({ selections, onRemove }) => {
    const sol = selections.step1
        ? SOLUTION_TYPES[
              STEPS_DATA[0].options.find((o) => o.id === selections.step1)
                  ?.solutionType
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

    const rows = [
        {
            category: "Тип решения + базовые функции",
            items: [{ label: sol?.label, price: basePrice, locked: true }],
        },
        s4opt && s4opt.id !== "max"
            ? {
                  category: "Платформа",
                  items: [
                      {
                          label: s4opt.includedLabel,
                          price: null,
                          locked: false,
                          key: "step4",
                      },
                  ],
              }
            : null,
        step3Extras.length > 0
            ? {
                  category: "Передача данных",
                  items: step3Extras.map((o) => ({
                      label: o.optionLabel,
                      price: o.price,
                      locked: false,
                      key: "step3",
                      optId: o.id,
                  })),
              }
            : null,
        s5opt && !s5opt.included
            ? {
                  category: "Дизайн",
                  items: [
                      {
                          label: s5opt.optionLabel,
                          price: s5opt.price,
                          locked: false,
                          key: "step5",
                      },
                  ],
              }
            : null,
        step2Extras.length > 0
            ? {
                  category: "Дополнительные опции",
                  items: step2Extras.map((o) => ({
                      label: o.optionLabel,
                      price: o.price,
                      locked: false,
                      key: "step2",
                      optId: o.id,
                  })),
              }
            : null,
        s6opt && s6opt.multiplier !== 1
            ? {
                  category: "Скорость работы",
                  items: [
                      {
                          label: s6opt.optionLabel,
                          badge: s6opt.badge,
                          price: null,
                          locked: false,
                          key: "step6",
                      },
                  ],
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
                            <span className={styles.summaryCat}>
                                {row.category}
                            </span>
                            <div className={styles.summaryItems}>
                                {row.items.map((item, ii) => (
                                    <div
                                        key={ii}
                                        className={styles.summaryItem}
                                    >
                                        <span
                                            className={styles.summaryItemLabel}
                                        >
                                            {item.label}
                                        </span>
                                        {item.price != null &&
                                            item.price > 0 && (
                                                <span
                                                    className={
                                                        styles.summaryItemPrice
                                                    }
                                                >
                                                    + {formatPrice(item.price)}
                                                </span>
                                            )}
                                        {item.price != null &&
                                            item.price === 0 &&
                                            item.locked && (
                                                <span
                                                    className={
                                                        styles.summaryItemPrice
                                                    }
                                                >
                                                    ≈ {formatPrice(basePrice)}
                                                </span>
                                            )}
                                        {item.badge && (
                                            <span
                                                className={
                                                    styles.listBadgePrimary +
                                                    " " +
                                                    styles.listBadge
                                                }
                                            >
                                                {item.badge}
                                            </span>
                                        )}
                                        {item.locked ? (
                                            <LockSvg
                                                className={styles.lockIcon}
                                            />
                                        ) : (
                                            <button
                                                className={styles.trashBtn}
                                                onClick={() =>
                                                    onRemove(
                                                        item.key,
                                                        item.optId,
                                                    )
                                                }
                                                type="button"
                                            >
                                                <TrashSvg
                                                    className={styles.trashIcon}
                                                />
                                            </button>
                                        )}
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

// --- Summary step (access control) ---
const AccessControlSummaryStep = ({ selections, onQuantityChange }) => {
    const modelOpt = ACCESS_CONTROL_STEPS[0].options.find(
        (o) => o.id === selections.ac_model,
    );
    const modelImg = modelOpt ? MODEL_IMAGES[modelOpt.image] : null;

    const quantityLabel =
        selections.ac_quantity_type === "single"
            ? "1 устройство"
            : selections.ac_quantity_type === "exact"
              ? `${selections.ac_quantity} устройств`
              : "Уточняется";

    return (
        <div className={styles.summaryLeft}>
            <p className={styles.acSummaryTitle}>Что вошло в расчет?</p>
            <div className={styles.summaryTable}>
                <div className={styles.summaryRows}>
                    {/* Biometric module row */}
                    {modelOpt && (
                        <div className={`${styles.summaryRow} ${styles.summaryRowVertical}`}>
                            <div className={styles.acSummaryRowHeader}>
                                <span className={styles.acSummaryCat}>
                                    Биометрический модуль
                                </span>
                                <div className={styles.acSummaryRowRight}>
                                    <span className={styles.acSummaryItemLabel}>
                                        {modelOpt.title}
                                    </span>
                                    {modelOpt.price > 0 && (
                                        <span className={styles.summaryItemPrice}>
                                            ≈ {formatPrice(modelOpt.price)}
                                        </span>
                                    )}
                                </div>
                            </div>
                            {modelImg && (
                                <img
                                    src={modelImg}
                                    alt={modelOpt.title}
                                    className={styles.acSummaryModelImage}
                                />
                            )}
                        </div>
                    )}

                    {/* Quantity row */}
                    {selections.ac_quantity_type && (
                        <div className={`${styles.summaryRow} ${styles.summaryRowVertical}`}>
                            <div className={styles.acSummaryRowHeader}>
                                <span className={styles.acSummaryCat}>Количество</span>
                                <div className={styles.acSummaryRowRight}>
                                    <span className={styles.acSummaryItemLabel}>
                                        {quantityLabel}
                                    </span>
                                    {selections.ac_quantity_type === "exact" && (
                                        <span className={`${styles.listBadge} ${styles.listBadgePrimary}`}>
                                            множитель × {selections.ac_quantity}
                                        </span>
                                    )}
                                </div>
                            </div>
                            {selections.ac_quantity_type === "exact" && onQuantityChange && (
                                <div className={styles.quantityCounter}>
                                    <button
                                        className={styles.counterBtn}
                                        onClick={() =>
                                            onQuantityChange(Math.max(1, selections.ac_quantity - 1))
                                        }
                                        type="button"
                                    >
                                        <svg width="24" height="4" viewBox="0 0 24 4" fill="none">
                                            <rect width="24" height="4" rx="2" fill="#6B6E6E" />
                                        </svg>
                                    </button>
                                    <span className={styles.counterValue}>
                                        {selections.ac_quantity}
                                    </span>
                                    <button
                                        className={styles.counterBtn}
                                        onClick={() =>
                                            onQuantityChange(Math.min(100, selections.ac_quantity + 1))
                                        }
                                        type="button"
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <rect x="0" y="10" width="24" height="4" rx="2" fill="#6B6E6E" />
                                            <rect x="10" y="0" width="4" height="24" rx="2" fill="#6B6E6E" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const SCROLLBAR_TRACK_H = 435;

// --- Main page ---
const CalculateCostPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { isAuthenticated, user } = useAuth();
    const [currentStep, setCurrentStep] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [calculatedPrice, setCalculatedPrice] = useState(null);
    const [priceLoading, setPriceLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [selections, setSelections] = useState({
        step1: null,
        step2: ["accept_requests"],
        step3: ["email_chat"],
        step4: null,
        step5: null,
        step6: null,
        ac_model: null,
        ac_quantity_type: null,
        ac_quantity: 1,
    });
    const [contactForm, setContactForm] = useState({
        name: "",
        phone: "",
        email: "",
        comment: "",
    });

    const cardsScrollRef = useRef(null);
    const thumbRef = useRef(null);
    const trackRef = useRef(null);

    const updateThumb = useCallback(() => {
        const el = cardsScrollRef.current;
        const thumb = thumbRef.current;
        const track = trackRef.current;
        if (!el || !thumb || !track) return;
        const scrollable = el.scrollHeight > el.clientHeight + 1;
        track.style.visibility = scrollable ? "visible" : "hidden";
        if (scrollable) {
            const ratio = el.clientHeight / el.scrollHeight;
            const h = Math.max(ratio * SCROLLBAR_TRACK_H, 32);
            const pct = el.scrollTop / (el.scrollHeight - el.clientHeight);
            thumb.style.height = h + "px";
            thumb.style.top = pct * (SCROLLBAR_TRACK_H - h) + "px";
        }
    }, []);

    useEffect(() => {
        const service = searchParams.get("service");
        const presetStep1 = service ? STEP1_BY_SERVICE[service] : null;

        if (!presetStep1) {
            return;
        }

        setSelections((prev) => {
            if (prev.step1 === presetStep1) {
                return prev;
            }

            return {
                ...prev,
                step1: presetStep1,
            };
        });

        setCurrentStep((prev) => (prev < 2 ? 2 : prev));
    }, [searchParams]);

    useEffect(() => {
        const el = cardsScrollRef.current;
        if (!el) return;
        updateThumb();
        el.addEventListener("scroll", updateThumb);
        const ro = new ResizeObserver(updateThumb);
        ro.observe(el);
        return () => {
            el.removeEventListener("scroll", updateThumb);
            ro.disconnect();
        };
    }, [currentStep, updateThumb]);

    useEffect(() => {
        if (currentStep !== 7 || !isAuthenticated) {
            return undefined;
        }

        let cancelled = false;

        (async () => {
            let profileUser = user;

            try {
                const data = await fetchProfile();
                profileUser = data.user;
            } catch {
                // оставляем user из контекста
            }

            if (cancelled || !profileUser) {
                return;
            }

            setContactForm((prev) => ({
                ...prev,
                name: prev.name || profileUser.name || "",
                phone: prev.phone || profileUser.phone || "",
                email: prev.email || profileUser.email || "",
            }));
        })();

        return () => {
            cancelled = true;
        };
    }, [currentStep, isAuthenticated, user]);

    const costPayload = buildCostJsonPayload(selections);
    const localPrice = computePrice(selections);
    const price = calculatedPrice ?? localPrice;

    useEffect(() => {
        if (!costPayload) {
            setCalculatedPrice(null);
            return undefined;
        }

        const controller = new AbortController();
        setPriceLoading(true);

        (async () => {
            try {
                const url = `/api/calculatedCost?costJson=${encodeURIComponent(JSON.stringify(costPayload))}`;
                const response = await fetch(url, { signal: controller.signal });

                if (!response.ok) {
                    return;
                }

                const data = await response.json();

                if (
                    typeof data.calculatedCost === "number" &&
                    Number.isFinite(data.calculatedCost)
                ) {
                    setCalculatedPrice(data.calculatedCost);
                }
            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error("[CalculateCostPage] calculatedCost", err);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setPriceLoading(false);
                }
            }
        })();

        return () => controller.abort();
    }, [JSON.stringify(costPayload)]);

    const stepData = (() => {
        if (currentStep === 1) return STEPS_DATA[0];
        if (isAccessControl && currentStep === 2) return ACCESS_CONTROL_STEPS[0];
        if (isAccessControl && currentStep === 3) return ACCESS_CONTROL_STEPS[1];
        if (!isAccessControl && currentStep >= 2 && currentStep <= 6)
            return STEPS_DATA[currentStep - 1];
        return null;
    })();

    const canContinue = () => {
        if (currentStep === 1) return !!selections.step1;
        if (isAccessControl) {
            if (currentStep === 2) return !!selections.ac_model;
            if (currentStep === 3) return !!selections.ac_quantity_type;
            return true;
        }
        if (currentStep === 4) return !!selections.step4;
        if (currentStep === 6) return !!selections.step6;
        return true;
    };

    const handleRadioChange = (stepKey, id) => {
        setSelections((prev) => ({ ...prev, [stepKey]: id }));
    };

    const handleCheckboxChange = (stepKey, id) => {
        setSelections((prev) => {
            const cur = prev[stepKey];
            return {
                ...prev,
                [stepKey]: cur.includes(id)
                    ? cur.filter((x) => x !== id)
                    : [...cur, id],
            };
        });
    };

    const handleRemove = (key, optId) => {
        if (key === "step2" || key === "step3") {
            setSelections((prev) => ({
                ...prev,
                [key]: prev[key].filter((x) => x !== optId),
            }));
        } else {
            setSelections((prev) => ({ ...prev, [key]: null }));
        }
    };

    const handleSubmit = async () => {
        setSubmitError("");

        if (!contactForm.name.trim() || !contactForm.phone.trim() || !contactForm.email.trim()) {
            setSubmitError("Заполните имя, телефон и почту");
            return;
        }

        const payload = buildCostJsonPayload(selections);
        const summary = buildCalculatorSummary(selections);
        const commentParts = [contactForm.comment.trim(), summary].filter(Boolean);
        const body = {
            name: contactForm.name.trim(),
            phone: contactForm.phone.trim(),
            email: contactForm.email.trim(),
            comment: commentParts.join("\n\n"),
            calculatedCost: price,
            costPayload: payload,
        };

        setIsSubmitting(true);

        try {
            await submitFeedback(body);
            setShowModal(true);
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : "Не удалось отправить заявку");
        } finally {
            setIsSubmitting(false);
        }
    };

    const sol = selections.step1
        ? SOLUTION_TYPES[
              STEPS_DATA[0].options.find((o) => o.id === selections.step1)
                  ?.solutionType
          ]
        : null;

    const acModelOpt = isAccessControl && selections.ac_model
        ? ACCESS_CONTROL_STEPS[0].options.find((o) => o.id === selections.ac_model)
        : null;

    const pageTitleSuffix = (() => {
        if (!selections.step1) return null;
        if (isAccessControl) {
            if (acModelOpt) {
                return `биометрического модуля ${acModelOpt.title.replace("Model ", "")}`;
            }
            return "биометрических модулей";
        }
        return sol?.name ?? null;
    })();

    const cardsAreaClass = [
        styles.cardsArea,
        stepData &&
        (stepData.layout === "list" || stepData.layout === "biometric-list")
            ? styles.cardsAreaList
            : "",
        stepData && stepData.layout === "grid-4" ? styles.cardsAreaGrid4 : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={styles.page}>
            <div className={styles.twoCol}>
                {/* Left block */}
                <div className={styles.leftBlock}>
                    {/* Header */}
                    {!isFinalStep && (
                        <div className={styles.header}>
                            <h1 className={styles.pageTitle}>
                                Расчет стоимости{" "}
                                {pageTitleSuffix ? (
                                    <span className={styles.pageTitleAccent}>
                                        {pageTitleSuffix}
                                    </span>
                                ) : (
                                    "решения"
                                )}
                            </h1>
                            <p className={styles.pageSubtitle}>
                                Ответьте на несколько простых вопросов. Мы
                                покажем предварительную стоимость
                            </p>
                        </div>
                    )}

                    {isFinalStep && (
                        <div className={styles.summaryHeader}>
                            <h1 className={styles.pageTitleFinal}>
                                Предварительная стоимость
                            </h1>
                            <p className={styles.summaryPrice}>
                                ≈ {formatPrice(price)}
                            </p>
                        </div>
                    )}

                    <Stepper current={currentStep} total={totalSteps} />

                    {/* Steps: fixed question title + scrollable cards + custom scrollbar */}
                    {!isFinalStep && (
                        <div className={styles.cardsSection}>
                            {stepData && (
                                <p className={styles.questionTitle}>
                                    {stepData.question}
                                </p>
                            )}
                            <div className={styles.cardsRow}>
                                <div
                                    ref={cardsScrollRef}
                                    className={styles.cardsScroll}
                                >
                                    {stepData && (
                                        <div className={cardsAreaClass}>
                                            {/* Standard radio grid */}
                                            {stepData.type === "radio" &&
                                                stepData.layout !== "list" &&
                                                stepData.layout !== "grid-4" &&
                                                stepData.layout !== "biometric-list" &&
                                                stepData.options.map((opt) => (
                                                    <RadioCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={
                                                            selections[
                                                                `step${currentStep}`
                                                            ]
                                                        }
                                                        onChange={(id) =>
                                                            handleRadioChange(
                                                                `step${currentStep}`,
                                                                id,
                                                            )
                                                        }
                                                        showHint={
                                                            currentStep === 1 &&
                                                            selections.step1 ===
                                                                opt.id
                                                        }
                                                        tall={currentStep === 1}
                                                    />
                                                ))}
                                            {/* Checkbox grid */}
                                            {stepData.type === "checkbox" &&
                                                stepData.options.map((opt) => (
                                                    <CheckboxCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={
                                                            selections[
                                                                `step${currentStep}`
                                                            ]
                                                        }
                                                        onChange={(id) =>
                                                            handleCheckboxChange(
                                                                `step${currentStep}`,
                                                                id,
                                                            )
                                                        }
                                                    />
                                                ))}
                                            {/* Messenger grid-4 */}
                                            {stepData.layout === "grid-4" &&
                                                stepData.options.map((opt) => (
                                                    <MessengerCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={
                                                            selections.step4
                                                        }
                                                        onChange={(id) =>
                                                            handleRadioChange(
                                                                "step4",
                                                                id,
                                                            )
                                                        }
                                                    />
                                                ))}
                                            {/* Urgency list */}
                                            {stepData.layout === "list" &&
                                                stepData.options.map((opt) => (
                                                    <ListRadioCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={
                                                            selections.step6
                                                        }
                                                        onChange={(id) =>
                                                            handleRadioChange(
                                                                "step6",
                                                                id,
                                                            )
                                                        }
                                                    />
                                                ))}
                                            {/* Biometric model list */}
                                            {stepData.layout === "biometric-list" &&
                                                stepData.options.map((opt) => (
                                                    <BiometricModelCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={
                                                            selections.ac_model
                                                        }
                                                        onChange={(id) =>
                                                            setSelections(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    ac_model: id,
                                                                }),
                                                            )
                                                        }
                                                    />
                                                ))}
                                            {/* Quantity selection */}
                                            {stepData.layout === "quantity" &&
                                                stepData.options.map((opt) => (
                                                    <QuantityOptionCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={
                                                            selections.ac_quantity_type
                                                        }
                                                        onChange={(id) =>
                                                            setSelections(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    ac_quantity_type:
                                                                        id,
                                                                }),
                                                            )
                                                        }
                                                        quantity={
                                                            selections.ac_quantity
                                                        }
                                                        onQuantityChange={(qty) =>
                                                            setSelections(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    ac_quantity:
                                                                        qty,
                                                                }),
                                                            )
                                                        }
                                                    />
                                                ))}
                                        </div>
                                    )}
                                </div>

                                {/* Custom scrollbar track */}
                                <div
                                    ref={trackRef}
                                    className={styles.scrollbarTrack}
                                >
                                    <div
                                        ref={thumbRef}
                                        className={styles.scrollbarThumb}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Final step: summary */}
                    {isFinalStep && (
                        <div className={styles.summaryBlock}>
                            {isAccessControl ? (
                                <AccessControlSummaryStep
                                    selections={selections}
                                    onQuantityChange={(qty) =>
                                        setSelections((prev) => ({
                                            ...prev,
                                            ac_quantity: qty,
                                        }))
                                    }
                                />
                            ) : (
                                <SummaryStep
                                    selections={selections}
                                    onRemove={handleRemove}
                                />
                            )}
                        </div>
                    )}

                    {/* Navigation buttons */}
                    <div className={styles.navRow}>
                        {currentStep === 1 ? (
                            <button
                                className={styles.btnOutline}
                                onClick={() =>
                                    navigate(
                                        `/${ROUTER.INDEX.children.SERVICES}`,
                                    )
                                }
                                type="button"
                            >
                                Смотреть список услуг
                            </button>
                        ) : (
                            <button
                                className={styles.btnOutline}
                                onClick={() => setCurrentStep((s) => s - 1)}
                                type="button"
                            >
                                Вернуться назад
                            </button>
                        )}

                        {!isFinalStep && (
                            <button
                                className={`${styles.btnPrimary} ${!canContinue() ? styles.btnPrimaryDisabled : ""}`}
                                onClick={() =>
                                    canContinue() &&
                                    setCurrentStep((s) => s + 1)
                                }
                                type="button"
                                disabled={!canContinue()}
                            >
                                {currentStep === totalSteps - 1
                                    ? "Перейти к результатам"
                                    : "Продолжить"}
                            </button>
                        )}
                    </div>
                </div>
                {/* end leftBlock */}

                {/* Right panel */}
                {!isFinalStep && (
                    <RightPanel
                        step={currentStep}
                        selections={selections}
                        price={price}
                    />
                )}

                {isFinalStep && (
                    <div
                        className={`${styles.rightPanel} ${styles.rightPanelStep7}`}
                    >
                        <h3 className={styles.panelTitle}>Следующий шаг</h3>
                        <p className={styles.panelAccent}>
                            Вы заполняете заявку
                        </p>
                        <p className={styles.panelNextDesc}>
                            Мы получаем ваш запрос, уточняем детали проекта,
                            подготавливаем рекомендации и сообщаем точную
                            стоимость
                        </p>
                        <p className={styles.panelSubtitle}>Заполните данные</p>
                        <div className={styles.contactFields}>
                            <Input
                                value={contactForm.name}
                                onChange={(e) =>
                                    setContactForm((p) => ({
                                        ...p,
                                        name: e.target.value,
                                    }))
                                }
                                placeholder="Ваше имя"
                                fullWidth
                            />
                            <Input
                                value={contactForm.phone}
                                onChange={(e) =>
                                    setContactForm((p) => ({
                                        ...p,
                                        phone: e.target.value,
                                    }))
                                }
                                placeholder="Телефон"
                                fullWidth
                            />
                            <Input
                                value={contactForm.email}
                                onChange={(e) =>
                                    setContactForm((p) => ({
                                        ...p,
                                        email: e.target.value,
                                    }))
                                }
                                placeholder="Почта"
                                type="email"
                                fullWidth
                            />
                            <Textarea
                                value={contactForm.comment}
                                onChange={(e) =>
                                    setContactForm((p) => ({
                                        ...p,
                                        comment: e.target.value,
                                    }))
                                }
                                placeholder="Дополнительно..."
                                fullWidth
                                rows={4}
                            />
                        </div>
                        {submitError && (
                            <p className={styles.submitError}>{submitError}</p>
                        )}
                        <button
                            className={styles.submitBtn}
                            onClick={handleSubmit}
                            type="button"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Отправка…" : "Отправить заявку"}
                        </button>
                        <div className={styles.consentText}>
                            <InfoSvg className={styles.consentInfoIcon} />
                            <span>
                                Отправляя заявку, я подтверждаю своё{" "}
                                <a
                                    href={`/${ROUTER.PRIVACY_POLICY.path}`}
                                    className={styles.consentLink}
                                >
                                    согласие
                                </a>{" "}
                                на обработку персональных данных
                            </span>
                        </div>
                    </div>
                )}
            </div>
            {/* end twoCol */}

            <Popup
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                withBlur
                icon={
                    <HandshakeIcon
                        width={48}
                        height={48}
                        style={{ color: "#0553DB" }}
                    />
                }
                title="Спасибо за заявку!"
                description="Мы свяжемся с вами в ближайшее время."
                buttonText="Выйти на главную"
                onButtonClick={() => navigate("/")}
            />
        </div>
    );
};

export default CalculateCostPage;
