export const ROUTER = {
    INDEX: {
        path: "/",
        children: {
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
            ZOLOTOY: "analysis-zolotoy",
            LOGISTIC: "logistic-app",
            BIOMETRICS: "biometrics",
        },
    },
    DEMO: {
        path: "demo",
        children: {
            LOGISTIC_DEMO: {
                path: "logistic-demo",
                children: {
                    LOGISTIC_DEMO_COMPLETED: "completed",
                }
            },
            ZOLOTOY_DEMO: {
                path: "zolotoy-demo",
                children: {
                    ZOLOTOY_DEMO_COMPLETED: "completed",
                }
            },
        }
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
    PERSONAL_ACCOUNT: {
        path: "personal-account",
        children: {
            APPLICATIONS: "applications",
        },
    },
    NOTFOUND: {
        path: "*"
    }
};