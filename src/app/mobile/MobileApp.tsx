import { Link } from "react-router";
import { MobileProvider, useMobile } from "./MobileContext";
import { SplashScreen, WelcomeScreen, RoleSelectScreen } from "./screens/OnboardingScreens";
import { LoginScreen, SignupCustomerScreen, SignupProScreen, OTPScreen, ForgotPasswordScreen } from "./screens/AuthScreens";
import {
  CustomerHomeScreen, CustomerSearchScreen, CustomerJobsScreen,
  CustomerMessagesScreen, CustomerProfileScreen,
} from "./screens/CustomerScreens";
import {
  ProDashboardScreen, ProJobsScreen, ProMessagesScreen,
  ProEarningsScreen, ProProfileScreen,
} from "./screens/ProScreens";
import {
  ProDetailScreen, PostJobScreen, PostJobSuccessScreen,
  NotificationsScreen, SettingsScreen, SavedProsScreen,
  PaymentScreen, PaymentSuccessScreen, HelpScreen, AboutScreen,
} from "./screens/MiscScreens";

function ScreenRouter() {
  const { screen } = useMobile();

  switch (screen) {
    case "splash":            return <SplashScreen />;
    case "welcome":           return <WelcomeScreen />;
    case "role-select":       return <RoleSelectScreen />;
    case "login":             return <LoginScreen />;
    case "signup-customer":   return <SignupCustomerScreen />;
    case "signup-pro":        return <SignupProScreen />;
    case "otp-verify":        return <OTPScreen />;
    case "forgot-password":   return <ForgotPasswordScreen />;
    case "customer-home":     return <CustomerHomeScreen />;
    case "customer-search":   return <CustomerSearchScreen />;
    case "customer-jobs":     return <CustomerJobsScreen />;
    case "customer-messages": return <CustomerMessagesScreen />;
    case "customer-profile":  return <CustomerProfileScreen />;
    case "pro-dashboard":     return <ProDashboardScreen />;
    case "pro-jobs":          return <ProJobsScreen />;
    case "pro-messages":      return <ProMessagesScreen />;
    case "pro-earnings":      return <ProEarningsScreen />;
    case "pro-profile":       return <ProProfileScreen />;
    case "pro-detail":        return <ProDetailScreen />;
    case "post-job":          return <PostJobScreen />;
    case "post-job-success":  return <PostJobSuccessScreen />;
    case "notifications":     return <NotificationsScreen />;
    case "settings":          return <SettingsScreen />;
    case "saved-pros":        return <SavedProsScreen />;
    case "payment":           return <PaymentScreen />;
    case "payment-success":   return <PaymentSuccessScreen />;
    case "help":              return <HelpScreen />;
    case "about":             return <AboutScreen />;
    default:                  return <CustomerHomeScreen />;
  }
}

function PhoneFrame() {
  return (
    <div
      className="relative mx-auto"
      style={{
        width: 390,
        height: 844,
        borderRadius: 52,
        background: "#111",
        padding: "12px 8px",
        boxShadow: "0 0 0 2px #2a2a2a, 0 0 0 4px #1a1a1a, 0 60px 120px rgba(0,0,0,0.6), inset 0 0 0 1px #333",
      }}
    >
      {/* Side buttons */}
      <div className="absolute" style={{ left: -3, top: 120, width: 3, height: 36, background: "#2a2a2a", borderRadius: "3px 0 0 3px" }} />
      <div className="absolute" style={{ left: -3, top: 170, width: 3, height: 60, background: "#2a2a2a", borderRadius: "3px 0 0 3px" }} />
      <div className="absolute" style={{ left: -3, top: 244, width: 3, height: 60, background: "#2a2a2a", borderRadius: "3px 0 0 3px" }} />
      <div className="absolute" style={{ right: -3, top: 180, width: 3, height: 90, background: "#2a2a2a", borderRadius: "0 3px 3px 0" }} />

      {/* Screen area */}
      <div
        className="w-full h-full overflow-hidden relative"
        style={{ borderRadius: 44, background: "#faf8f4" }}
      >
        {/* Dynamic island */}
        <div
          className="absolute top-3 left-1/2 -translate-x-1/2 z-50"
          style={{ width: 120, height: 34, background: "#000", borderRadius: 20 }}
        />

        {/* Screen content */}
        <div className="absolute inset-0 overflow-hidden" style={{ paddingTop: 0 }}>
          <ScreenRouter />
        </div>
      </div>
    </div>
  );
}

function MobileAppContent() {
  const { screen, userType } = useMobile();
  const isOnboarding = ["splash", "welcome", "role-select"].includes(screen);
  const isAuth = ["login", "signup-customer", "signup-pro", "otp-verify", "forgot-password"].includes(screen);

  let modeLabel = "";
  if (!isOnboarding && !isAuth) {
    modeLabel = userType === "pro" ? "Professional view" : "Customer view";
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start py-10 px-4" style={{ background: "#0f1b2d" }}>
      {/* Page header */}
      <div className="mb-6 text-center max-w-lg">
        <div className="flex items-center justify-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#f12236" }}>
            <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 900, fontSize: 16, color: "#fff" }}>P</span>
          </div>
          <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#fff" }}>Prophix Mobile</span>
          {modeLabel && (
            <span className="px-2.5 py-1 rounded-full" style={{ background: "rgba(241,34,54,0.2)", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#f12236" }}>
              {modeLabel}
            </span>
          )}
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
          Interactive prototype — iOS & Android · Click through all screens
        </p>
      </div>

      {/* Phone */}
      <PhoneFrame />

      {/* Quick nav hints */}
      <div className="mt-6 flex flex-wrap gap-3 justify-center max-w-lg">
        {[
          { label: "← Web app", href: "/" },
          { label: "Search", href: "/search" },
          { label: "Post a job", href: "/post-job" },
        ].map(link => (
          <Link key={link.label} to={link.href}
            className="px-4 py-2 rounded-full no-underline"
            style={{ background: "rgba(255,255,255,0.08)", fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
            {link.label}
          </Link>
        ))}
      </div>

      {/* Instructions */}
      <div className="mt-5 text-center max-w-xs">
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)", lineHeight: 1.6 }}>
          Tap through the onboarding, sign in with demo credentials, and explore both Customer and Professional flows.
        </p>
      </div>
    </div>
  );
}

export default function MobileApp() {
  return (
    <MobileProvider>
      <MobileAppContent />
    </MobileProvider>
  );
}
