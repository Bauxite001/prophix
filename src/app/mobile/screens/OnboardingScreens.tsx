import { useEffect } from "react";
import { useMobile } from "../MobileContext";
import { StatusBar } from "../components/MobileUI";
import imgHero from "../../../imports/image.png";

const SLIDES = [
  {
    title: "Find trusted technical pros",
    body: "Browse hundreds of verified electricians, plumbers, tilers, and more — all background-checked and ready to work.",
    color: "#0f1b2d",
    light: false,
  },
  {
    title: "Post a job or hire directly",
    body: "Describe what you need, receive competitive quotes, or search and hire a professional directly.",
    color: "#f12236",
    light: true,
  },
  {
    title: "Pay safely, track every step",
    body: "Secure in-app payments, real-time job tracking, and dispute support — every job is protected.",
    color: "#1c8a5e",
    light: true,
  },
];

export function SplashScreen() {
  const { navigate } = useMobile();

  useEffect(() => {
    const t = setTimeout(() => navigate("welcome"), 2000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-full" style={{ background: "#0f1b2d" }}>
      {/* Logo mark */}
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center" style={{ background: "#f12236" }}>
          <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 900, fontSize: 36, color: "#fff" }}>P</span>
        </div>
        <div className="text-center">
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 28, color: "#fff", letterSpacing: "-0.5px" }}>
            Prophix
          </p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "2px", textTransform: "uppercase", marginTop: 4 }}>
            NIGERIA'S TRADE MARKETPLACE
          </p>
        </div>
      </div>

      {/* Loading dots */}
      <div className="absolute bottom-16 flex gap-2">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-2 h-2 rounded-full" style={{ background: i === 0 ? "#f12236" : "rgba(255,255,255,0.3)", animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
    </div>
  );
}

export function WelcomeScreen() {
  const { welcomeSlide, setWelcomeSlide, navigate } = useMobile();
  const slide = SLIDES[welcomeSlide];

  const next = () => {
    if (welcomeSlide < SLIDES.length - 1) {
      setWelcomeSlide(welcomeSlide + 1);
    } else {
      navigate("role-select");
    }
  };

  const skip = () => navigate("role-select");

  return (
    <div className="flex flex-col h-full" style={{ background: "#0f1b2d" }}>
      <StatusBar dark />

      {/* Hero image */}
      <div className="relative shrink-0" style={{ height: 340 }}>
        <img src={imgHero} alt="Professional at work" className="w-full h-full object-cover" style={{ filter: "brightness(0.75)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, #0f1b2d 100%)" }} />

        {/* Skip */}
        <button onClick={skip} className="absolute top-4 right-5"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
          Skip
        </button>

        {/* Slide indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setWelcomeSlide(i)}
              style={{ width: i === welcomeSlide ? 20 : 6, height: 6, borderRadius: 3, background: i === welcomeSlide ? "#f12236" : "rgba(255,255,255,0.4)", transition: "width 0.3s" }} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-7 pt-6 pb-8">
        <div className="mb-3">
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 11, color: "#f12236", letterSpacing: "1.5px", textTransform: "uppercase" }}>
            {welcomeSlide + 1} / {SLIDES.length}
          </span>
        </div>
        <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 28, color: "#fff", lineHeight: 1.15, letterSpacing: "-0.5px", marginBottom: 14 }}>
          {slide.title}
        </h1>
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15.5, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, flex: 1 }}>
          {slide.body}
        </p>

        <button onClick={next}
          className="w-full py-4 rounded-2xl flex items-center justify-center"
          style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>
          {welcomeSlide < SLIDES.length - 1 ? "Continue" : "Get started"}
        </button>
      </div>
    </div>
  );
}

export function RoleSelectScreen() {
  const { navigate, setSignupType } = useMobile();

  const select = (type: "customer" | "pro") => {
    setSignupType(type);
    navigate("login");
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />

      <div className="flex-1 flex flex-col px-7 pt-8 pb-8">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-10">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#f12236" }}>
            <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 900, fontSize: 18, color: "#fff" }}>P</span>
          </div>
          <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>Prophix</span>
        </div>

        <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d", lineHeight: 1.2, marginBottom: 8 }}>
          How will you use Prophix?
        </h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.55, marginBottom: 32 }}>
          Choose your account type to get started.
        </p>

        {/* Customer card */}
        <button onClick={() => select("customer")}
          className="w-full rounded-2xl border-2 p-5 text-left mb-4 hover:border-[#f12236] transition-colors"
          style={{ borderColor: "#d8dee3", background: "#fff" }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3" style={{ background: "#fff3f4" }}>
            <span style={{ fontSize: 24 }}>🏠</span>
          </div>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#0f1b2d", marginBottom: 4 }}>
            I need a professional
          </p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.5 }}>
            Post jobs, search trades, hire verified professionals, and make secure payments.
          </p>
        </button>

        {/* Pro card */}
        <button onClick={() => select("pro")}
          className="w-full rounded-2xl border-2 p-5 text-left mb-8 hover:border-[#f12236] transition-colors"
          style={{ borderColor: "#d8dee3", background: "#fff" }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3" style={{ background: "#f0fdf8" }}>
            <span style={{ fontSize: 24 }}>🔧</span>
          </div>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#0f1b2d", marginBottom: 4 }}>
            I am a professional
          </p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.5 }}>
            Create your profile, get verified, receive job requests, and grow your business.
          </p>
        </button>

        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", textAlign: "center" }}>
          Already have an account?{" "}
          <button onClick={() => navigate("login")} style={{ color: "#f12236", fontWeight: 600 }}>Log in</button>
        </p>
      </div>
    </div>
  );
}
