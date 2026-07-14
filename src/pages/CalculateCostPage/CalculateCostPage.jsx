import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./CalculateCostPage.module.css";
import {
    STEPS_DATA,
    ACCESS_CONTROL_STEPS,
    DATA_BRANCH_STEPS,
    SOLUTION_TYPES,
} from "./briefData";
import { ROUTER } from "@utils/router-path";
import Input from "@components/Input/Input";
import Textarea from "@components/Textarea/Textarea";
import Popup from "@components/Popup/Popup";
import {
    buildCostJsonPayload,
    buildCalculatorSummary,
} from "@utils/calculateCostPayload";
import { submitFeedback, fetchProfile } from "@utils/api";
import { useAuth } from "@context/AuthContext";
import { ReactComponent as HandshakeIcon } from "@assets/icons/Handshake.svg";
import { ReactComponent as InfoSvg } from "@assets/icons/Info.svg";

import { formatPrice } from "./utils/formatPrice";
import { computePrice } from "./utils/computePrice";
import Stepper from "./components/Stepper";
import RadioCard from "./components/RadioCard";
import CheckboxCard from "./components/CheckboxCard";
import MessengerCard from "./components/MessengerCard";
import ListRadioCard from "./components/ListRadioCard";
import BiometricModelCard from "./components/BiometricModelCard";
import QuantityOptionCard from "./components/QuantityOptionCard";
import RightPanel from "./components/RightPanel";
import SummaryStep from "./components/SummaryStep";
import DataSummaryStep from "./components/DataSummaryStep";
import AccessControlSummaryStep from "./components/AccessControlSummaryStep";

const STEP1_BY_SERVICE = {
    miniapp: "requests",
    analytics: "data",
    biometrics: "access",
};

const SCROLLBAR_TRACK_H = 435;

const CalculateCostPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { isAuthenticated, user } = useAuth();
    const [currentStep, setCurrentStep] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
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
        data_source: null,
        data_formats: ["excel_csv"],
        data_analysis: ["basic_tables"],
        data_users: ["basic_roles"],
        data_design: null,
        data_extras: ["no_extras"],
        data_timeline: null,
    });
    const [contactForm, setContactForm] = useState({
        name: "",
        phone: "",
        email: "",
        comment: "",
    });
    const [formErrors, setFormErrors] = useState({
        name: "",
        phone: "",
        email: "",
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
        if (!presetStep1) return;

        setSelections((prev) => {
            if (prev.step1 === presetStep1) return prev;
            return { ...prev, step1: presetStep1 };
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

    const isAccessControl = selections.step1 === "access";
    const isData = selections.step1 === "data";
    const totalSteps = isAccessControl ? 4 : isData ? 9 : 7;
    const isFinalStep = currentStep === totalSteps;

    useEffect(() => {
        if (!isFinalStep || !isAuthenticated) return undefined;

        let cancelled = false;
        (async () => {
            let profileUser = user;
            try {
                const data = await fetchProfile();
                profileUser = data.user;
            } catch {
                // оставляем user из контекста
            }
            if (cancelled || !profileUser) return;
            setContactForm((prev) => ({
                ...prev,
                name: prev.name || profileUser.name || "",
                phone: prev.phone || profileUser.phone || "",
                email: prev.email || profileUser.email || "",
            }));
        })();

        return () => { cancelled = true; };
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
                if (!response.ok) return;
                const data = await response.json();
                if (typeof data.calculatedCost === "number" && Number.isFinite(data.calculatedCost)) {
                    setCalculatedPrice(data.calculatedCost);
                }
            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error("[CalculateCostPage] calculatedCost", err);
                }
            } finally {
                if (!controller.signal.aborted) setPriceLoading(false);
            }
        })();

        return () => controller.abort();
    }, [JSON.stringify(costPayload)]);

    const stepData = (() => {
        if (currentStep === 1) return STEPS_DATA[0];
        if (isAccessControl && currentStep === 2) return ACCESS_CONTROL_STEPS[0];
        if (isAccessControl && currentStep === 3) return ACCESS_CONTROL_STEPS[1];
        if (isData && currentStep >= 2 && currentStep <= 8) return DATA_BRANCH_STEPS[currentStep - 2];
        if (!isAccessControl && !isData && currentStep >= 2 && currentStep <= 6) return STEPS_DATA[currentStep - 1];
        return null;
    })();

    const canContinue = () => {
        if (currentStep === 1) return !!selections.step1;
        if (isAccessControl) {
            if (currentStep === 2) return !!selections.ac_model;
            if (currentStep === 3) return !!selections.ac_quantity_type;
            return true;
        }
        if (isData) {
            if (currentStep === 8) return !!selections.data_timeline;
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
                [stepKey]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
            };
        });
    };

    const handleRemove = (key, optId) => {
        setDeleteTarget({ key, optId });
    };

    const confirmRemove = () => {
        if (!deleteTarget) return;
        const { key, optId } = deleteTarget;
        if (["step2", "step3", "data_formats", "data_analysis", "data_users", "data_extras"].includes(key)) {
            setSelections((prev) => ({ ...prev, [key]: prev[key].filter((x) => x !== optId) }));
        } else {
            setSelections((prev) => ({ ...prev, [key]: null }));
        }
        setDeleteTarget(null);
    };

    const validateForm = () => {
        const errors = { name: "", phone: "", email: "" };
        if (!contactForm.name.trim()) errors.name = "Введите ваше имя";
        if (!contactForm.phone.trim()) errors.phone = "Введите номер телефона";
        if (!contactForm.email.trim()) errors.email = "Введите адрес почты";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email))
            errors.email = "Введите корректный email";
        setFormErrors(errors);
        return !Object.values(errors).some(Boolean);
    };

    const handleSubmit = async () => {
        setSubmitError("");
        if (!validateForm()) return;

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
        ? SOLUTION_TYPES[STEPS_DATA[0].options.find((o) => o.id === selections.step1)?.solutionType]
        : null;

    const acModelOpt =
        isAccessControl && selections.ac_model
            ? ACCESS_CONTROL_STEPS[0].options.find((o) => o.id === selections.ac_model)
            : null;

    const pageTitleSuffix = (() => {
        if (!selections.step1) return null;
        if (isAccessControl) {
            if (acModelOpt) return `биометрического модуля ${acModelOpt.title.replace("Model ", "")}`;
            return "биометрических модулей";
        }
        return sol?.name ?? null;
    })();

    const selKey = stepData?.selectionKey ?? `step${currentStep}`;

    const cardsAreaClass = [
        styles.cardsArea,
        stepData && (stepData.layout === "list" || stepData.layout === "biometric-list")
            ? styles.cardsAreaList
            : "",
        stepData && stepData.layout === "grid-4" ? styles.cardsAreaGrid4 : "",
    ]
        .filter(Boolean)
        .join(" ");

    const useTallCard = stepData?.layout === "grid";

    return (
        <div className={styles.page}>
            <div className={styles.twoCol}>
                {/* Left block */}
                <div className={styles.leftBlock}>
                    {!isFinalStep && (
                        <div className={styles.header}>
                            <h1 className={styles.pageTitle}>
                                Расчет стоимости{" "}
                                {pageTitleSuffix ? (
                                    <span className={styles.pageTitleAccent}>{pageTitleSuffix}</span>
                                ) : (
                                    "решения"
                                )}
                            </h1>
                            <p className={styles.pageSubtitle}>
                                Ответьте на несколько простых вопросов. Мы покажем предварительную стоимость
                            </p>
                        </div>
                    )}

                    {isFinalStep && (
                        <div className={styles.summaryHeader}>
                            <h1 className={styles.pageTitleFinal}>Предварительная стоимость</h1>
                            <p className={styles.summaryPrice}>≈ {formatPrice(price)}</p>
                        </div>
                    )}

                    <Stepper current={currentStep} total={totalSteps} />

                    {!isFinalStep && (
                        <div className={styles.cardsSection}>
                            {stepData && (
                                <p className={styles.questionTitle}>{stepData.question}</p>
                            )}
                            <div className={styles.cardsRow}>
                                <div ref={cardsScrollRef} className={styles.cardsScroll}>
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
                                                        selected={selections[selKey]}
                                                        onChange={(id) => handleRadioChange(selKey, id)}
                                                        showHint={currentStep === 1 && selections.step1 === opt.id}
                                                        tall={useTallCard}
                                                    />
                                                ))}

                                            {/* Checkbox grid */}
                                            {stepData.type === "checkbox" &&
                                                stepData.options.map((opt) => (
                                                    <CheckboxCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={selections[selKey]}
                                                        onChange={(id) => handleCheckboxChange(selKey, id)}
                                                        tall={useTallCard}
                                                    />
                                                ))}

                                            {/* Messenger grid-4 */}
                                            {stepData.layout === "grid-4" &&
                                                stepData.options.map((opt) => (
                                                    <MessengerCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={selections.step4}
                                                        onChange={(id) => handleRadioChange("step4", id)}
                                                    />
                                                ))}

                                            {/* Timeline list */}
                                            {stepData.layout === "list" &&
                                                stepData.options.map((opt) => (
                                                    <ListRadioCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={selections[selKey]}
                                                        onChange={(id) => handleRadioChange(selKey, id)}
                                                    />
                                                ))}

                                            {/* Biometric model list */}
                                            {stepData.layout === "biometric-list" &&
                                                stepData.options.map((opt) => (
                                                    <BiometricModelCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={selections.ac_model}
                                                        onChange={(id) =>
                                                            setSelections((prev) => ({ ...prev, ac_model: id }))
                                                        }
                                                    />
                                                ))}

                                            {/* Quantity selection */}
                                            {stepData.layout === "quantity" &&
                                                stepData.options.map((opt) => (
                                                    <QuantityOptionCard
                                                        key={opt.id}
                                                        option={opt}
                                                        selected={selections.ac_quantity_type}
                                                        onChange={(id) =>
                                                            setSelections((prev) => ({ ...prev, ac_quantity_type: id }))
                                                        }
                                                        quantity={selections.ac_quantity}
                                                        onQuantityChange={(qty) =>
                                                            setSelections((prev) => ({ ...prev, ac_quantity: qty }))
                                                        }
                                                    />
                                                ))}
                                        </div>
                                    )}
                                </div>

                                {/* Custom scrollbar track */}
                                <div ref={trackRef} className={styles.scrollbarTrack}>
                                    <div ref={thumbRef} className={styles.scrollbarThumb} />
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
                                        setSelections((prev) => ({ ...prev, ac_quantity: qty }))
                                    }
                                />
                            ) : isData ? (
                                <DataSummaryStep selections={selections} onRemove={handleRemove} />
                            ) : (
                                <SummaryStep selections={selections} onRemove={handleRemove} />
                            )}
                        </div>
                    )}

                    {/* Navigation buttons */}
                    <div className={styles.navRow}>
                        {currentStep === 1 ? (
                            <button
                                className={styles.btnOutline}
                                onClick={() => navigate(`/${ROUTER.INDEX.children.SERVICES}`)}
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
                                onClick={() => canContinue() && setCurrentStep((s) => s + 1)}
                                type="button"
                                disabled={!canContinue()}
                            >
                                {currentStep === totalSteps - 1 ? "Перейти к результатам" : "Продолжить"}
                            </button>
                        )}
                    </div>
                </div>
                {/* end leftBlock */}

                {/* Right panel */}
                {!isFinalStep && (
                    <RightPanel step={currentStep} selections={selections} price={price} />
                )}

                {isFinalStep && (
                    <div className={`${styles.rightPanel} ${styles.rightPanelStep7}`}>
                        <h3 className={styles.panelTitle}>Следующий шаг</h3>
                        <p className={styles.panelAccent}>Вы заполняете заявку</p>
                        <p className={styles.panelNextDesc}>
                            Мы получаем ваш запрос, уточняем детали проекта, подготавливаем рекомендации и
                            сообщаем точную стоимость
                        </p>
                        <p className={styles.panelSubtitle}>Заполните данные</p>
                        <div className={styles.contactFields}>
                            <Input
                                value={contactForm.name}
                                onChange={(e) => {
                                    setContactForm((p) => ({ ...p, name: e.target.value }));
                                    if (formErrors.name) setFormErrors((p) => ({ ...p, name: "" }));
                                }}
                                placeholder="Ваше имя"
                                error={formErrors.name}
                                fullWidth
                            />
                            <Input
                                value={contactForm.phone}
                                onChange={(e) => {
                                    setContactForm((p) => ({ ...p, phone: e.target.value }));
                                    if (formErrors.phone) setFormErrors((p) => ({ ...p, phone: "" }));
                                }}
                                placeholder="Телефон"
                                error={formErrors.phone}
                                fullWidth
                            />
                            <Input
                                value={contactForm.email}
                                onChange={(e) => {
                                    setContactForm((p) => ({ ...p, email: e.target.value }));
                                    if (formErrors.email) setFormErrors((p) => ({ ...p, email: "" }));
                                }}
                                placeholder="Почта"
                                type="email"
                                error={formErrors.email}
                                fullWidth
                            />
                            <Textarea
                                value={contactForm.comment}
                                onChange={(e) =>
                                    setContactForm((p) => ({ ...p, comment: e.target.value }))
                                }
                                placeholder="Дополнительно..."
                                fullWidth
                                rows={4}
                            />
                        </div>
                        {submitError && <p className={styles.submitError}>{submitError}</p>}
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
                icon={<HandshakeIcon width={48} height={48} style={{ color: "#0553DB" }} />}
                title="Спасибо за заявку!"
                description="Мы свяжемся с вами в ближайшее время."
                buttonText="Выйти на главную"
                onButtonClick={() => navigate("/")}
            />

            <Popup isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} withBlur>
                <div className={styles.deletePopupIcon}>
                    <svg viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M28 4L33.5 10.5H42C43.1 10.5 44 11.4 44 12.5V21L50.5 26.5L44 32V40.5C44 41.6 43.1 42.5 42 42.5H33.5L28 49L22.5 42.5H14C12.9 42.5 12 41.6 12 40.5V32L5.5 26.5L12 21V12.5C12 11.4 12.9 10.5 14 10.5H22.5L28 4Z"
                            fill="currentColor"
                            fillOpacity="0.12"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                        />
                        <text
                            x="28"
                            y="33"
                            textAnchor="middle"
                            fontSize="22"
                            fontWeight="600"
                            fill="currentColor"
                            fontFamily="Inter, sans-serif"
                        >
                            ?
                        </text>
                    </svg>
                </div>
                <h2
                    style={{
                        fontSize: 24,
                        fontWeight: 600,
                        color: "#2D2E2E",
                        textAlign: "center",
                        margin: 0,
                    }}
                >
                    Удалить параметр из расчёта?
                </h2>
                <p
                    style={{
                        fontSize: 16,
                        color: "#6B6E6E",
                        textAlign: "center",
                        margin: 0,
                        lineHeight: 1.5,
                    }}
                >
                    Он не будет учтен при разработке итогового продукта
                </p>
                <div className={styles.deletePopupButtons}>
                    <button
                        className={styles.deletePopupCancel}
                        onClick={() => setDeleteTarget(null)}
                        type="button"
                    >
                        Оставить
                    </button>
                    <button
                        className={styles.deletePopupConfirm}
                        onClick={confirmRemove}
                        type="button"
                    >
                        Да
                    </button>
                </div>
            </Popup>
        </div>
    );
};

export default CalculateCostPage;
