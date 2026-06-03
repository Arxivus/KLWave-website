export const ROUTER = {
    INDEX: {
        path: "/",
        children: {
            MAIN: "main",
            CALCULATE_COST: "calculate-cost",
            CASES: "cases",
            SERVICES: "services",
            ABOUT_COMPANY: "about-company",
            CONTACTS: "contacts",
        },
    },
    CASES_DETAIL: {
        path: "cases-detail",
        children: {
            ANALYSIS: "analysis-zolotoy",
            LOGISTIC: "logistic-app",
            BIOMETRICS: "biometrics",
        },
    },
    PRIVACY_POLICY: {
        path: "privacy-policy",
    },
    FAQ: {
        path: "faq",
    },
    REGISTER: {
        path: "register",
    },
};