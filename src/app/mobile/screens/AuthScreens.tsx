import { useState } from "react";
import { Eye, EyeOff, ChevronDown, Check } from "lucide-react";
import { useMobile } from "../MobileContext";
import { StatusBar, MobileHeader, MobileInput, RedButton, OutlineButton } from "../components/MobileUI";
import { TRADES } from "../../data/nigeriaLocations";

function DemoCard({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="rounded-2xl p-4 mt-4" style={{ background: "#f1eee6", border: "1px solid #d8dee3" }}>
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600, fontSize: 10.5, color: "#5c6b7a", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 8 }}>
        Demo credentials
      </p>
      <div className="flex gap-4 mb-3">
        <div className="flex-1">
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, color: "#0f1b2d", marginBottom: 2 }}>Customer</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a" }}>demo.customer@prophix.ng</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a" }}>Demo@1234</p>
        </div>
        <div className="flex-1">
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, color: "#0f1b2d", marginBottom: 2 }}>Professional</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a" }}>demo.pro@prophix.ng</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a" }}>Demo@1234</p>
        </div>
      </div>
      <button onClick={onLogin}
        className="w-full py-2 rounded-xl text-center"
        style={{ background: "#0f1b2d", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#fff" }}>
        Quick demo login (Customer)
      </button>
    </div>
  );
}

export function LoginScreen() {
  const { navigate, login, signupType } = useMobile();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    login(signupType || "customer");
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader showBack title="" />

      <div className="flex-1 overflow-y-auto px-6 pb-8">
        <div className="mb-8 mt-2">
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 11, color: "#f12236", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 6 }}>
            Welcome back
          </p>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d", lineHeight: 1.15 }}>
            Log in to Prophix
          </h2>
        </div>

        <div className="flex flex-col gap-4 mb-6">
          <MobileInput label="Email address" placeholder="you@example.com" type="email" value={email} onChange={setEmail} />
          <MobileInput label="Password" placeholder="Your password" type={showPw ? "text" : "password"} value={password} onChange={setPassword}
            suffix={
              <button onClick={() => setShowPw(!showPw)}>
                {showPw ? <EyeOff size={18} color="#5c6b7a" /> : <Eye size={18} color="#5c6b7a" />}
              </button>
            }
          />
          <button onClick={() => navigate("forgot-password")} className="text-right"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#f12236" }}>
            Forgot password?
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <RedButton label={loading ? "Logging in…" : "Log in"} onPress={handleLogin} />
          <OutlineButton label="Create an account" onPress={() => navigate(signupType === "pro" ? "signup-pro" : "signup-customer")} />
        </div>

        <DemoCard onLogin={() => login("customer")} />

        <div className="mt-5 flex items-center gap-3">
          <div className="flex-1 h-px bg-[#d8dee3]" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>or</span>
          <div className="flex-1 h-px bg-[#d8dee3]" />
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {[
            { icon: "G", label: "Continue with Google", bg: "#fff" },
            { icon: "f", label: "Continue with Facebook", bg: "#1877f2", light: true },
          ].map(opt => (
            <button key={opt.label}
              className="w-full py-3.5 rounded-2xl border flex items-center justify-center gap-3"
              style={{ borderColor: "#d8dee3", background: opt.bg }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: 16, color: opt.light ? "#fff" : "#333" }}>{opt.icon}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: opt.light ? "#fff" : "#0f1b2d" }}>{opt.label}</span>
            </button>
          ))}
        </div>

        <p className="text-center mt-6" style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>
          By continuing, you agree to our{" "}
          <span style={{ color: "#f12236", fontWeight: 600 }}>Terms</span> and{" "}
          <span style={{ color: "#f12236", fontWeight: 600 }}>Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}

export function SignupCustomerScreen() {
  const { navigate, login } = useMobile();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "" });
  const [step, setStep] = useState(1);

  const set = (k: keyof typeof form) => (v: string) => setForm(f => ({ ...f, [k]: v }));

  if (step === 2) {
    return (
      <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
        <StatusBar />
        <MobileHeader title="Create account" />
        <div className="flex gap-1.5 px-6 mb-6">
          {[1, 2].map(i => <div key={i} className="flex-1 h-1 rounded-full" style={{ background: i <= step ? "#f12236" : "#d8dee3" }} />)}
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-8 flex flex-col gap-4">
          <div>
            <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d", marginBottom: 4 }}>Account settings</h3>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Set your email and password</p>
          </div>
          <MobileInput label="Email address" placeholder="you@example.com" type="email" value={form.email} onChange={set("email")} />
          <MobileInput label="Password" placeholder="Min. 8 characters" type="password" value={form.password} onChange={set("password")} />
          <MobileInput label="Phone number" placeholder="+234 801 234 5678" type="tel" value={form.phone} onChange={set("phone")} />
          <div className="mt-2">
            <RedButton label="Continue" onPress={() => navigate("otp-verify")} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Create account" />
      <div className="flex gap-1.5 px-6 mb-6">
        {[1, 2].map(i => <div key={i} className="flex-1 h-1 rounded-full" style={{ background: i <= step ? "#f12236" : "#d8dee3" }} />)}
      </div>
      <div className="flex-1 overflow-y-auto px-6 pb-8 flex flex-col gap-4">
        <div>
          <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d", marginBottom: 4 }}>Personal information</h3>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Tell us a bit about yourself</p>
        </div>
        <MobileInput label="First name" placeholder="Chukwuemeka" value={form.firstName} onChange={set("firstName")} />
        <MobileInput label="Last name" placeholder="Okafor" value={form.lastName} onChange={set("lastName")} />
        <div className="mt-2">
          <RedButton label="Continue" onPress={() => setStep(2)} />
          <div className="mt-4 text-center">
            <button onClick={() => navigate("login")}
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>
              Already have an account? <span style={{ color: "#f12236", fontWeight: 600 }}>Log in</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SignupProScreen() {
  const { navigate } = useMobile();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "", trade: "", experience: "" });

  const set = (k: keyof typeof form) => (v: string) => setForm(f => ({ ...f, [k]: v }));

  const steps = ["Personal Info", "Trade & Skills", "Verify ID", "Certifications"];

  const renderStep = () => {
    if (step === 1) return (
      <div className="flex flex-col gap-4">
        <MobileInput label="First name" placeholder="Aminu" value={form.firstName} onChange={set("firstName")} />
        <MobileInput label="Last name" placeholder="Musa" value={form.lastName} onChange={set("lastName")} />
        <MobileInput label="Email address" placeholder="aminu@example.com" type="email" value={form.email} onChange={set("email")} />
        <MobileInput label="Phone number" placeholder="+234 812 345 6789" type="tel" value={form.phone} onChange={set("phone")} />
        <MobileInput label="Password" placeholder="Min. 8 characters" type="password" value={form.password} onChange={set("password")} />
      </div>
    );
    if (step === 2) return (
      <div className="flex flex-col gap-4">
        <div>
          <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Primary trade</label>
          <div className="relative">
            <select value={form.trade} onChange={e => setForm(f => ({ ...f, trade: e.target.value }))}
              className="w-full px-4 py-3.5 rounded-xl border outline-none bg-white appearance-none"
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: form.trade ? "#0f1b2d" : "#9ca3af", borderColor: "#d8dee3" }}>
              <option value="">Select your trade</option>
              {TRADES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5c6b7a] pointer-events-none" />
          </div>
        </div>
        <div>
          <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Years of experience</label>
          <div className="grid grid-cols-4 gap-2">
            {["1–2", "3–5", "6–10", "10+"].map(y => (
              <button key={y} onClick={() => setForm(f => ({ ...f, experience: y }))}
                className="py-3 rounded-xl border text-center transition-colors"
                style={{
                  fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14,
                  borderColor: form.experience === y ? "#f12236" : "#d8dee3",
                  background: form.experience === y ? "#fff3f4" : "#fff",
                  color: form.experience === y ? "#f12236" : "#0f1b2d",
                }}>
                {y}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d", marginBottom: 8 }}>Also skilled in</p>
          <div className="flex flex-wrap gap-2">
            {TRADES.slice(0, 6).map(t => (
              <span key={t} className="px-3 py-1.5 rounded-full border text-sm"
                style={{ fontFamily: "Inter, sans-serif", fontSize: 13, borderColor: "#d8dee3", color: "#5c6b7a" }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
    if (step === 3) return (
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl p-4" style={{ background: "#f1eee6" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d", marginBottom: 4 }}>Why we verify</p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", lineHeight: 1.5 }}>
            ID verification protects both professionals and customers. Your information is encrypted and never shared.
          </p>
        </div>
        {["National ID / NIN", "Driver's Licence", "International Passport"].map(doc => (
          <button key={doc}
            className="w-full p-4 rounded-2xl border-2 border-dashed flex items-center gap-3"
            style={{ borderColor: "#d8dee3", background: "#fff" }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#f1eee6" }}>
              <span style={{ fontSize: 18 }}>📄</span>
            </div>
            <div className="flex-1 text-left">
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>{doc}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>Tap to upload a clear photo</p>
            </div>
          </button>
        ))}
        <button className="w-full py-4 rounded-2xl border-2 border-dashed flex flex-col items-center gap-2"
          style={{ borderColor: "#d8dee3" }}>
          <span style={{ fontSize: 28 }}>🤳</span>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>Take a selfie</p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>For liveness verification</p>
        </button>
        <div className="rounded-xl p-3 flex items-center gap-3" style={{ background: "rgba(28, 138, 94, 0.08)" }}>
          <span style={{ fontSize: 16 }}>🔒</span>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#1c8a5e", lineHeight: 1.4 }}>
            256-bit encryption · NDPR compliant · Your data is safe
          </p>
        </div>
      </div>
    );
    if (step === 4) return (
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl p-4" style={{ background: "#f1eee6" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", lineHeight: 1.5 }}>
            Certifications increase your visibility and help you win more jobs. Upload any relevant documents — COREN, NAFDAC, or trade certificates.
          </p>
        </div>
        {["Trade Certificate", "Professional Licence", "Regulatory Membership"].map(cert => (
          <button key={cert}
            className="w-full p-4 rounded-2xl border flex items-center justify-between"
            style={{ borderColor: "#d8dee3", background: "#fff" }}>
            <div className="flex items-center gap-3">
              <span style={{ fontSize: 22 }}>🏅</span>
              <div className="text-left">
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>{cert}</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>Optional but recommended</p>
              </div>
            </div>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236" }}>Upload</span>
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Professional sign up" />

      {/* Progress */}
      <div className="px-6 mb-4">
        <div className="flex gap-1.5 mb-2">
          {steps.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full transition-all"
              style={{ background: i < step ? "#f12236" : "#d8dee3" }} />
          ))}
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>
          Step {step} of {steps.length} — <span style={{ fontWeight: 600 }}>{steps[step - 1]}</span>
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-8">
        {renderStep()}
        <div className="mt-6 flex flex-col gap-3">
          <RedButton
            label={step < steps.length ? "Continue" : "Complete profile"}
            onPress={() => {
              if (step < steps.length) setStep(step + 1);
              else navigate("otp-verify");
            }}
          />
          {step === 1 && (
            <button onClick={() => navigate("login")}
              className="text-center"
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>
              Already have an account? <span style={{ color: "#f12236", fontWeight: 600 }}>Log in</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function OTPScreen() {
  const { navigate, signupType, login } = useMobile();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const handleDigit = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (v && i < 5) {
      document.getElementById(`otp-${i + 1}`)?.focus();
    }
    if (next.every(d => d !== "")) {
      setLoading(true);
      setTimeout(() => login(signupType || "customer"), 1000);
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="" />

      <div className="flex-1 overflow-y-auto px-7 pb-8">
        <div className="mb-8 mt-2">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5" style={{ background: "#fff3f4" }}>
            <span style={{ fontSize: 32 }}>📱</span>
          </div>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d", marginBottom: 8 }}>Verify your number</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.5 }}>
            We sent a 6-digit code to your phone number. Enter it below to verify your account.
          </p>
        </div>

        <div className="flex gap-3 mb-6">
          {digits.map((d, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={e => handleDigit(i, e.target.value)}
              className="flex-1 h-14 text-center rounded-xl border-2 outline-none focus:border-[#f12236] transition-colors bg-white"
              style={{
                fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d",
                borderColor: d ? "#f12236" : "#d8dee3",
              }}
            />
          ))}
        </div>

        {loading && (
          <div className="flex justify-center mb-4">
            <div className="px-4 py-2 rounded-full" style={{ background: "#d1fae5" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#1c8a5e" }}>
                <Check size={14} className="inline mr-1" />Verified! Logging you in…
              </p>
            </div>
          </div>
        )}

        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a", textAlign: "center", marginBottom: 16 }}>
          Didn't receive it?{" "}
          <button style={{ color: "#f12236", fontWeight: 600 }}>Resend code</button>
        </p>

        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a", textAlign: "center" }}>
          Code expires in <span style={{ fontWeight: 700, color: "#f12236" }}>04:32</span>
        </p>
      </div>
    </div>
  );
}

export function ForgotPasswordScreen() {
  const { navigate } = useMobile();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="" />
      <div className="flex-1 flex flex-col items-center justify-center px-7 pb-8 text-center gap-5">
        <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "#d1fae5" }}>
          <Check size={36} color="#1c8a5e" strokeWidth={2.5} />
        </div>
        <div>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d", marginBottom: 8 }}>Check your email</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.6 }}>
            We sent password reset instructions to <strong style={{ color: "#0f1b2d" }}>{email || "your email"}</strong>
          </p>
        </div>
        <button onClick={() => navigate("login")} className="w-full py-4 rounded-2xl"
          style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>
          Back to login
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="" />
      <div className="flex-1 overflow-y-auto px-7 pb-8">
        <div className="mb-8 mt-2">
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d", marginBottom: 8 }}>Forgot password?</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.6 }}>
            No worries. Enter your email and we'll send you reset instructions.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <MobileInput label="Email address" placeholder="you@example.com" type="email" value={email} onChange={setEmail} />
          <RedButton label="Send reset link" onPress={() => setSent(true)} />
          <button onClick={() => navigate("login")} className="text-center"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#5c6b7a" }}>
            ← Back to login
          </button>
        </div>
      </div>
    </div>
  );
}
