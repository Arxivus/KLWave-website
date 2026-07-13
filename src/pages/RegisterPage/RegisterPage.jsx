import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./RegisterPage.module.css";
import Input from "@components/Input/Input";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { ROUTER } from "@utils/router-path";
import { useAuth } from "@context/AuthContext";
import LetterSentImg from "@assets/images/Letter_Sent.png";
import CompleteImg from "@assets/images/Complete.png";
import RegisterBg from "@assets/images/Register-Background.svg?url";

const STEPS = {
    FORM: "form",
    CONFIRMATION: "confirmation",
    SUCCESS: "success",
};

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const KLWaveLogo = () => (
    <svg
        width="130"
        height="20"
        viewBox="0 0 174 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M29.3034 25.2H24.4434L11.5914 12.24L3.59939 18V25.2H-0.000612199V1.04904e-05H3.59939V14.04L23.3634 1.04904e-05H28.6194L14.3274 10.26L29.3034 25.2ZM56.9362 25.2H32.8522V1.04904e-05H36.4522V21.6H56.9362V25.2ZM92.9036 16.128C92.9036 17.784 92.4956 19.308 91.6796 20.7C90.8636 22.068 89.7716 23.16 88.4036 23.976C87.0356 24.792 85.5116 25.2 83.8316 25.2C82.3436 25.2 80.9636 24.876 79.6916 24.228C78.4196 23.58 77.3636 22.704 76.5236 21.6C75.7076 22.704 74.6636 23.58 73.3916 24.228C72.1196 24.876 70.7396 25.2 69.2516 25.2C67.5956 25.2 66.0716 24.792 64.6796 23.976C63.3116 23.16 62.2196 22.068 61.4036 20.7C60.5876 19.308 60.1796 17.784 60.1796 16.128V1.04904e-05H63.7796V16.128C63.7796 17.136 64.0196 18.06 64.4996 18.9C65.0036 19.716 65.6636 20.376 66.4796 20.88C67.3196 21.36 68.2436 21.6 69.2516 21.6C70.2356 21.6 71.1356 21.372 71.9516 20.916C72.7676 20.436 73.4156 19.8 73.8956 19.008C74.3996 18.216 74.6756 17.34 74.7236 16.38V1.04904e-05H78.3596V16.128C78.3596 17.136 78.5996 18.06 79.0796 18.9C79.5836 19.716 80.2436 20.376 81.0596 20.88C81.8996 21.36 82.8236 21.6 83.8316 21.6C84.8396 21.6 85.7516 21.36 86.5676 20.88C87.4076 20.376 88.0676 19.716 88.5476 18.9C89.0516 18.06 89.3036 17.136 89.3036 16.128V1.04904e-05H92.9036V16.128ZM121.297 25.2H117.697V19.764H103.837V16.092H117.697V8.96401H108.337C107.161 8.96401 106.093 9.25201 105.133 9.82801C104.173 10.404 103.405 11.172 102.829 12.132C102.253 13.068 101.965 14.124 101.965 15.3V25.2H98.3292V15.3C98.3292 13.932 98.5812 12.648 99.0852 11.448C99.6132 10.224 100.333 9.15601 101.245 8.24401C102.181 7.33201 103.249 6.62401 104.449 6.12001C105.673 5.59201 106.969 5.32801 108.337 5.32801H121.297V25.2ZM149.501 5.40001L139.385 25.2H135.281L125.093 5.40001H129.197L137.333 21.204L145.433 5.40001H149.501ZM173.949 25.2H153.285V5.32801H173.949V8.96401H156.921V21.564H173.949V25.2ZM171.645 16.992H158.613V13.356H171.645V16.992Z"
            fill="url(#register_logo_grad)"
        />
        <defs>
            <linearGradient
                id="register_logo_grad"
                x1="175.656"
                y1="2.20001"
                x2="-3.34376"
                y2="25.2"
                gradientUnits="userSpaceOnUse"
            >
                <stop stopColor="#50C4F1" />
                <stop offset="1" stopColor="#174BF9" />
            </linearGradient>
        </defs>
    </svg>
);

const RegisterPage = () => {
    const navigate = useNavigate();
    const { register, login } = useAuth();
    const [mode, setMode] = useState("register");
    const [step, setStep] = useState(STEPS.FORM);
    const [apiError, setApiError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        name: "",
        lastName: "",
        email: "",
        password: "",
    });
    const [touched, setTouched] = useState({
        name: false,
        lastName: false,
        email: false,
        password: false,
    });
    const [countdown, setCountdown] = useState(15);
    const timerRef = useRef(null);

    useEffect(() => {
        if (step !== STEPS.SUCCESS) return;
        timerRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    navigate(`/${ROUTER.PERSONAL_ACCOUNT.path}`);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [step, navigate]);

    const errors = {
        name: touched.name && !form.name.trim() ? "Обязательное поле" : "",
        lastName:
            touched.lastName && !form.lastName.trim()
                ? "Обязательное поле"
                : "",
        email: touched.email
            ? !form.email.trim()
                ? "Обязательное поле"
                : !validateEmail(form.email)
                  ? "Введите корректный email"
                  : ""
            : "",
        password: touched.password
            ? form.password.length === 0
                ? "Обязательное поле"
                : form.password.length < 8
                  ? "Пароль должен содержать минимум 8 символов"
                  : ""
            : "",
    };

    const isFormValid =
        form.name.trim() &&
        form.lastName.trim() &&
        form.email.trim() &&
        validateEmail(form.email) &&
        form.password.length >= 8;

    const handleChange = (field) => (e) =>
        setForm((prev) => ({ ...prev, [field]: e.target.value }));

    const handleBlur = (field) => () =>
        setTouched((prev) => ({ ...prev, [field]: true }));

    const handleSubmit = async () => {
        setTouched({ name: true, lastName: true, email: true, password: true });
        setApiError("");

        if (mode === "login") {
            if (!form.email.trim() || !form.password) return;
            setIsSubmitting(true);
            try {
                await login(form.email.trim(), form.password);
                navigate(`/${ROUTER.PERSONAL_ACCOUNT.path}`);
            } catch (err) {
                setApiError(err instanceof Error ? err.message : "Ошибка входа");
            } finally {
                setIsSubmitting(false);
            }
            return;
        }

        if (!isFormValid) return;

        setIsSubmitting(true);
        try {
            await register({
                email: form.email.trim(),
                password: form.password,
                name: `${form.name.trim()} ${form.lastName.trim()}`.trim(),
            });
            setStep(STEPS.SUCCESS);
        } catch (err) {
            setApiError(err instanceof Error ? err.message : "Ошибка регистрации");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className={styles.page}>
            <img src={RegisterBg} className={styles.waveSvg} alt="" />
            <div className={styles.card}>
                <div className={styles.logoBlock}>
                    <KLWaveLogo />
                    <p className={styles.subtitle}>
                        {mode === "register" ? "Создание аккаунта" : "Вход в сервис"}
                    </p>
                </div>

                {step === STEPS.FORM && (
                    <div className={styles.form}>
                        {mode === "register" && (
                            <>
                                <Input
                                    label="Имя"
                                    value={form.name}
                                    onChange={handleChange("name")}
                                    onBlur={handleBlur("name")}
                                    placeholder="Введите имя"
                                    error={errors.name}
                                    fullWidth
                                />
                                <Input
                                    label="Фамилия"
                                    value={form.lastName}
                                    onChange={handleChange("lastName")}
                                    onBlur={handleBlur("lastName")}
                                    placeholder="Введите фамилию"
                                    error={errors.lastName}
                                    fullWidth
                                />
                            </>
                        )}
                        <Input
                            label="Почта"
                            value={form.email}
                            onChange={handleChange("email")}
                            onBlur={handleBlur("email")}
                            placeholder="example@gmail.com"
                            type="email"
                            error={errors.email}
                            fullWidth
                        />
                        <Input
                            label="Пароль"
                            value={form.password}
                            onChange={handleChange("password")}
                            onBlur={handleBlur("password")}
                            placeholder="••••••••"
                            type="password"
                            error={errors.password}
                            fullWidth
                        />
                        {apiError && <p className={styles.apiError}>{apiError}</p>}
                        <ButtonComponent
                            isSecondStyleUsed
                            isWidthGriddy
                            isContentCentered
                            size="sm"
                            disabled={mode === "register" ? !isFormValid || isSubmitting : isSubmitting}
                            onClick={handleSubmit}
                        >
                            {mode === "register" ? "Зарегистрироваться" : "Войти"}
                        </ButtonComponent>
                        <button
                            type="button"
                            className={styles.link}
                            onClick={() => {
                                setMode(mode === "register" ? "login" : "register");
                                setApiError("");
                            }}
                        >
                            {mode === "register"
                                ? "Уже есть аккаунт? Войти"
                                : "Нет аккаунта? Зарегистрироваться"}
                        </button>
                        {mode === "register" && (
                            <p className={styles.consent}>
                                Регистрируясь, я подтверждаю свое{" "}
                                <Link
                                    to={`/${ROUTER.PRIVACY_POLICY.path}`}
                                    className={styles.link}
                                >
                                    согласие
                                </Link>{" "}
                                на обработку персональных данных
                            </p>
                        )}
                    </div>
                )}

                {step === STEPS.CONFIRMATION && (
                    <div className={styles.stepContent}>
                        <div className={styles.confirmText}>
                            <p className={styles.confirmTitle}>
                                Отправили письмо на почту
                            </p>
                            <p className={styles.confirmEmail}>{form.email}</p>
                            <p className={styles.confirmHint}>
                                Перейдите по ссылке из письма
                                <br />
                                для завершения регистрации
                            </p>
                        </div>
                        <img
                            src={LetterSentImg}
                            alt=""
                            className={styles.illustration}
                        />
                        <p className={styles.spamHint}>
                            Если письма нет, проверьте папку «Спам»
                        </p>
                        <ButtonComponent
                            isSecondStyleUsed
                            isWidthGriddy
                            isContentCentered
                            size="sm"
                            onClick={() => {}}
                        >
                            Отправить письмо повторно
                        </ButtonComponent>
                    </div>
                )}

                {step === STEPS.SUCCESS && (
                    <div className={styles.stepContent}>
                        <div className={styles.successText}>
                            <p className={styles.successTitle}>
                                Поздравляем, аккаунт создан!
                            </p>
                            <p className={styles.successCountdown}>
                                Это окно закроется автоматически через{" "}
                                {formatTime(countdown)}
                            </p>
                        </div>
                        <img
                            src={CompleteImg}
                            alt=""
                            className={styles.illustration}
                        />
                        <ButtonComponent
                            isSecondStyleUsed
                            isWidthGriddy
                            isContentCentered
                            size="sm"
                            onClick={() => navigate(`/${ROUTER.INDEX.path}`)}
                        >
                            Перейти в сервис
                        </ButtonComponent>
                        <ButtonComponent
                            isWidthGriddy
                            isContentCentered
                            size="sm"
                            onClick={() =>
                                navigate(`/${ROUTER.PERSONAL_ACCOUNT.path}`)
                            }
                        >
                            Перейти в личный кабинет
                        </ButtonComponent>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RegisterPage;
