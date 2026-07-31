import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import MobileApp from "./mobile/MobileApp";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { SignUpPage } from "./pages/SignUpPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { SearchPage } from "./pages/SearchPage";
import { ProfessionalProfilePage } from "./pages/ProfessionalProfilePage";
import { PostJobPage } from "./pages/PostJobPage";
import { TradesPage } from "./pages/TradesPage";
import { AboutPage } from "./pages/AboutPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { FAQPage } from "./pages/FAQPage";
import { ContactPage } from "./pages/ContactPage";
import { BecomeProPage } from "./pages/BecomeProPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { CustomerDashboardPage } from "./pages/CustomerDashboardPage";
import { ProDashboardPage } from "./pages/ProDashboardPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        { index: true, Component: HomePage },
        { path: "search", Component: SearchPage },
        { path: "pro/:id", Component: ProfessionalProfilePage },
        { path: "post-job", Component: PostJobPage },
        { path: "trades", Component: TradesPage },
        { path: "about", Component: AboutPage },
        { path: "how-it-works", Component: HowItWorksPage },
        { path: "faq", Component: FAQPage },
        { path: "contact", Component: ContactPage },
        { path: "become-pro", Component: BecomeProPage },
        { path: "terms", Component: TermsPage },
        { path: "privacy", Component: PrivacyPage },
      ],
    },
    { path: "/login", Component: LoginPage },
    { path: "/signup", Component: SignUpPage },
    { path: "/forgot-password", Component: ForgotPasswordPage },
    { path: "/dashboard/customer", Component: CustomerDashboardPage },
    { path: "/dashboard/pro", Component: ProDashboardPage },
    { path: "/mobile", Component: MobileApp },
    { path: "*", Component: NotFoundPage },
  ],
  {
    basename: "/prophix/",
  },
);
