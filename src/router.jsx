import { createBrowserRouter } from "react-router-dom";

import { ROUTER } from "@utils/router-path";
import Layout from "@components/Layout/Layout";
import ListServicesPage from "@pages/ListServicesPage/ListServicesPage";
import CompanyCasesPage from "@pages/CompanyCasesPage/CompanyCasesPage";
import AboutCompanyPage from "@pages/AboutCompanyPage/AboutCompanyPage";
import MainPage from "@pages/MainPage/MainPage";
import BiometricModulesPage from "@pages/Cases/BiometricModulesPage/BiometricModulesPage";
import AnalyticsZolotoyPage from "@pages/Cases/AnalyticsZolotoyPage/AnalyticsZolotoyPage";
import LogisticsAppPage from "@pages/Cases/LogisticsAppPage/LogisticsAppPage";
import PrivacyPolicyPage from "@pages/PrivacyPolicyPage/PrivacyPolicyPage";
import FAQPage from "@pages/FAQPage/FAQPage";
import PersonalAccountLayout from "@components/PersonalAccountLayout/PersonalAccountLayout";
import PersonalAccountPage from "@pages/PersonalAccountPage/PersonalAccountPage";
import ApplicationsPage from "@pages/ApplicationsPage/ApplicationsPage";
import NotFoundPage from "@pages/NotFoundPage/NotFoundPage";
import DemoLayout from "@components/Demo/DemoLayout/DemoLayout";
import LogisticDemoCompleted from "@components/Demo/LogisticDemoCompleted/LogisticDemoCompleted";
import LogisticDemo from "@components/Demo/LogisticDemo/LogisticDemo";
import ZolotoyDemo from "@components/Demo/ZolotoyDemo/ZolotoyDemo";
import ZolotoyDemoCompleted from "@components/Demo/ZolotoyDemoCompleted/ZolotoyDemoCompleted";
import RegisterPage from "@pages/RegisterPage/RegisterPage";
import ContactsPage from "@pages/ContactsPage/ContactsPage";
import CalculateCostPage from "@pages/CalculateCostPage/CalculateCostPage";

export const router = createBrowserRouter([
    {
        path: ROUTER.REGISTER.path,
        element: <RegisterPage />,
    },
    {
        element: <Layout />,
        children: [
            {
                path: ROUTER.INDEX.path,
                children: [
                    {
                        index: true,
                        element: <MainPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.CALCULATE_COST,
                        element: <CalculateCostPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.CASES,
                        element: <CompanyCasesPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.SERVICES,
                        element: <ListServicesPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.ABOUT_COMPANY,
                        element: <AboutCompanyPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.CONTACTS,
                        element: <ContactsPage />,
                    },
                ],
            },
            {
                path: ROUTER.CASES_DETAIL.path,
                children: [
                    {
                        path: ROUTER.CASES_DETAIL.children.ZOLOTOY,
                        element: <AnalyticsZolotoyPage />,
                    },
                    {
                        path: ROUTER.CASES_DETAIL.children.LOGISTIC,
                        element: <LogisticsAppPage />,
                    },
                    {
                        path: ROUTER.CASES_DETAIL.children.BIOMETRICS,
                        element: <BiometricModulesPage />,
                    },
                ],
            },
            {
                path: ROUTER.PRIVACY_POLICY.path,
                element: <PrivacyPolicyPage />,
            },
            {
                path: ROUTER.FAQ.path,
                element: <FAQPage />,
            },
        ],
    },
    {
        element: <DemoLayout />,
        children: [
            {
                path: ROUTER.DEMO.path,
                children: [
                    {
                        path: ROUTER.DEMO.children.LOGISTIC_DEMO.path,
                        children: [
                            {
                                path: ":step",
                                element: <LogisticDemo />,
                            },
                            {
                                path: ROUTER.DEMO.children.LOGISTIC_DEMO
                                    .children.LOGISTIC_DEMO_COMPLETED,
                                element: <LogisticDemoCompleted />,
                            },
                        ],
                    },
                    {
                        path: ROUTER.DEMO.children.ZOLOTOY_DEMO.path,
                        children: [
                            {
                                path: ":step",
                                element: <ZolotoyDemo />,
                            },
                            {
                                path: ROUTER.DEMO.children.ZOLOTOY_DEMO.children
                                    .ZOLOTOY_DEMO_COMPLETED,
                                element: <ZolotoyDemoCompleted />,
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        path: ROUTER.PERSONAL_ACCOUNT.path,
        element: <PersonalAccountLayout />,
        children: [
            {
                index: true,
                element: <PersonalAccountPage />,
            },
            {
                path: ROUTER.PERSONAL_ACCOUNT.children.APPLICATIONS,
                element: <ApplicationsPage />,
            },
        ],
    },
    {
        path: ROUTER.NOTFOUND.path,
        element: <NotFoundPage />,
    },
]);
