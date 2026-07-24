import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type Screen =
  | "splash" | "welcome" | "role-select"
  | "login" | "signup-customer" | "signup-pro"
  | "pro-signup-trade" | "pro-signup-verify" | "pro-signup-certs" | "pro-signup-complete"
  | "otp-verify" | "forgot-password"
  | "customer-home" | "customer-search" | "customer-jobs" | "customer-messages" | "customer-profile"
  | "pro-dashboard" | "pro-jobs" | "pro-messages" | "pro-earnings" | "pro-profile"
  | "pro-detail" | "job-detail" | "post-job" | "post-job-review" | "post-job-success"
  | "notifications" | "settings" | "saved-pros" | "payment" | "payment-success"
  | "help" | "about" | "service-request" | "request-success";

export type UserType = "customer" | "pro" | null;

export interface ScreenParams {
  proId?: number;
  jobId?: number;
  [key: string]: unknown;
}

interface MobileContextValue {
  screen: Screen;
  navigate: (s: Screen, params?: ScreenParams) => void;
  goBack: () => void;
  replace: (s: Screen) => void;
  canGoBack: boolean;
  userType: UserType;
  setUserType: (t: UserType) => void;
  isAuthenticated: boolean;
  login: (type: UserType) => void;
  logout: () => void;
  activeTab: string;
  setActiveTab: (t: string) => void;
  params: ScreenParams;
  welcomeSlide: number;
  setWelcomeSlide: (n: number) => void;
  signupType: UserType;
  setSignupType: (t: UserType) => void;
}

const MobileContext = createContext<MobileContextValue | null>(null);

export function MobileProvider({ children }: { children: ReactNode }) {
  const [screenStack, setScreenStack] = useState<Screen[]>(["splash"]);
  const [userType, setUserType] = useState<UserType>(null);
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [params, setParams] = useState<ScreenParams>({});
  const [welcomeSlide, setWelcomeSlide] = useState(0);
  const [signupType, setSignupType] = useState<UserType>(null);

  const screen = screenStack[screenStack.length - 1];
  const canGoBack = screenStack.length > 1;

  const navigate = useCallback((s: Screen, p: ScreenParams = {}) => {
    setScreenStack(prev => [...prev, s]);
    setParams(p);
  }, []);

  const goBack = useCallback(() => {
    setScreenStack(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
  }, []);

  const replace = useCallback((s: Screen) => {
    setScreenStack(prev => [...prev.slice(0, -1), s]);
  }, []);

  const login = useCallback((type: UserType) => {
    setAuthenticated(true);
    setUserType(type);
    if (type === "pro") {
      setScreenStack(["pro-dashboard"]);
      setActiveTab("dashboard");
    } else {
      setScreenStack(["customer-home"]);
      setActiveTab("home");
    }
    setParams({});
  }, []);

  const logout = useCallback(() => {
    setAuthenticated(false);
    setUserType(null);
    setScreenStack(["welcome"]);
    setWelcomeSlide(0);
  }, []);

  return (
    <MobileContext.Provider value={{
      screen, navigate, goBack, replace, canGoBack,
      userType, setUserType, isAuthenticated, login, logout,
      activeTab, setActiveTab, params, welcomeSlide, setWelcomeSlide,
      signupType, setSignupType,
    }}>
      {children}
    </MobileContext.Provider>
  );
}

export function useMobile() {
  const ctx = useContext(MobileContext);
  if (!ctx) throw new Error("useMobile must be used within MobileProvider");
  return ctx;
}
