import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, ArrowLeft, Check } from "lucide-react";
import { useApp, UserRole } from "../context/AppContext";
import imgLogo from "figma:asset/12a297a061485bfaaf5b05e36d90f75d74713f62.png";
import { NIGERIA_STATES } from "../data/nigeriaLocations";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 no-underline" style={{ width: 123, height: 34 }}>
      <img src={imgLogo} alt="Prophix" style={{ width: 34, height: 34, objectFit: "contain" }} />
      <div className="flex flex-col" style={{ gap: 2.5 }}>
        <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 19, color: "#0f1b2d", lineHeight: "19px" }}>Prophix</span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 10, color: "#5c6b7a", letterSpacing: "0.8px", textTransform: "uppercase", lineHeight: "10px" }}>Handyman</span>
      </div>
    </Link>
  );
}

type Step = "role" | "details" | "verify";

export function SignUpPage() {
  const { signUp } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("role");
  const [role, setRole] = useState<UserRole>("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !state || !password || !agreed) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setStep("verify");
  };

  const handleOTP = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    signUp(name, email, password, role);
    setLoading(false);
    navigate(role === "pro" ? "/dashboard/pro" : "/dashboard/customer");
  };

  const updateOtp = (i: number, val: string) => {
    if (val.length > 1) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) {
      const el = document.getElementById(`otp-${i + 1}`);
      el?.focus();
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#faf8f4" }}>
      {/* Left */}
      <div className="hidden lg:flex flex-col justify-between p-12 w-[46%] shrink-0" style={{ background: "#0f1b2d" }}>
        <Logo />
        <div>
          <div className="mb-3" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "#f12236", letterSpacing: "0.72px", textTransform: "uppercase" }}>Join Prophix</div>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 36, color: "#fff", lineHeight: 1.12 }}>
            {role === "pro" ? "Start earning on your terms" : "Get your repairs done right"}
          </h2>
          <div className="flex flex-col gap-4 mt-8">
            {(role === "pro"
              ? ["Create a free professional profile", "Receive jobs from verified customers", "Set your own rates and availability", "Get paid securely through the platform"]
              : ["Browse 12,400+ verified professionals", "Post jobs for free in minutes", "Compare quotes from multiple pros", "Pay securely with dispute protection"]
            ).map((p, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "#f12236" }}>
                  <Check size={11} color="#fff" strokeWidth={3} />
                </span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.75)" }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)" }}>© 2026 Prophix Handyman.</p>
      </div>

      {/* Right */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="lg:hidden mb-8"><Logo /></div>
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 text-[#5c6b7a] hover:text-[#0f1b2d] mb-8 no-underline" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14 }}>
            <ArrowLeft size={16} /> Back to home
          </Link>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {(["role", "details", "verify"] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold"
                  style={{
                    background: step === s ? "#f12236" : (["role", "details", "verify"].indexOf(step) > i ? "#1c8a5e" : "#f1eee6"),
                    color: step === s || ["role", "details", "verify"].indexOf(step) > i ? "#fff" : "#5c6b7a",
                    fontFamily: "Inter, sans-serif",
                  }}>
                  {["role", "details", "verify"].indexOf(step) > i ? <Check size={13} strokeWidth={3} /> : i + 1}
                </div>
                {i < 2 && <div className="h-[2px] flex-1 w-8" style={{ background: ["role", "details", "verify"].indexOf(step) > i ? "#1c8a5e" : "#d8dee3" }} />}
              </div>
            ))}
            <span className="ml-2" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>
              {step === "role" ? "Choose role" : step === "details" ? "Your details" : "Verify account"}
            </span>
          </div>

          {step === "role" && (
            <div>
              <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d" }}>Create your account</h1>
              <p className="mb-7" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a" }}>How will you use Prophix?</p>
              <div className="flex flex-col gap-4">
                {([
                  { r: "customer" as UserRole, title: "I'm a Customer", desc: "Find and hire verified technical professionals for repairs, installations, and construction projects." },
                  { r: "pro" as UserRole, title: "I'm a Professional", desc: "Register as a verified tradesperson and grow your business with steady, local customers." },
                ] as { r: UserRole; title: string; desc: string }[]).map(({ r, title, desc }) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className="flex items-start gap-4 p-5 rounded-2xl border-2 text-left transition-all"
                    style={{ borderColor: role === r ? "#f12236" : "#d8dee3", background: role === r ? "#fff9f9" : "#fff" }}
                  >
                    <div className="w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0"
                      style={{ borderColor: role === r ? "#f12236" : "#d8dee3" }}>
                      {role === r && <div className="w-2.5 h-2.5 rounded-full bg-[#f12236]" />}
                    </div>
                    <div>
                      <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 16, color: "#0f1b2d" }}>{title}</p>
                      <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.5 }}>{desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep("details")} className="w-full py-3.5 rounded-xl text-white mt-6 transition-colors hover:bg-[#d91e2e]"
                style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                Continue as {role === "customer" ? "Customer" : "Professional"}
              </button>

              {/* Demo section */}
              <div className="mt-8 rounded-2xl p-5" style={{ background: "#f8f7f4", border: "1px solid #e8e4dc" }}>
                <p className="mb-3" style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d" }}>Demo Login</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { role: "customer" as UserRole, label: "Customer Demo", email: "demo.customer@prophix.ng" },
                    { role: "pro" as UserRole, label: "Professional Demo", email: "demo.pro@prophix.ng" },
                  ].map((demo) => (
                    <Link key={demo.role} to="/login" className="flex flex-col items-start p-3 rounded-xl border no-underline hover:border-[#f12236] transition-colors"
                      style={{ background: "#fff", borderColor: "#d8dee3" }}>
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{demo.label}</span>
                      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a", marginTop: 2 }}>{demo.email}</span>
                      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a" }}>Demo@1234</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === "details" && (
            <form onSubmit={handleDetails} className="flex flex-col gap-4">
              <div>
                <h1 className="mb-1" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d" }}>Your details</h1>
                <p className="mb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a" }}>Fill in your information to continue</p>
              </div>
              {[
                { label: "Full name", id: "name", type: "text", value: name, set: setName, placeholder: "Chidi Okonkwo" },
                { label: "Email address", id: "email", type: "email", value: email, set: setEmail, placeholder: "you@example.com" },
                { label: "Phone number", id: "phone", type: "tel", value: phone, set: setPhone, placeholder: "+234 800 000 0000" },
              ].map((f) => (
                <div key={f.id}>
                  <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">{f.label}</label>
                  <input type={f.type} value={f.value} onChange={(e) => f.set(e.target.value)} placeholder={f.placeholder}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3", background: "#fff" }} />
                </div>
              ))}
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">State</label>
                <select value={state} onChange={(e) => setState(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: state ? "#0f1b2d" : "#5c6b7a", borderColor: "#d8dee3", background: "#fff" }}>
                  <option value="">Select your state</option>
                  {NIGERIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 8 characters"
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors pr-12"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3", background: "#fff" }} />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5c6b7a]">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <input type="checkbox" id="agree" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="w-4 h-4 accent-[#f12236] mt-0.5" />
                <label htmlFor="agree" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", lineHeight: 1.5 }}>
                  I agree to Prophix's{" "}
                  <Link to="/terms" style={{ color: "#f12236", textDecoration: "none" }}>Terms of Service</Link>
                  {" "}and{" "}
                  <Link to="/privacy" style={{ color: "#f12236", textDecoration: "none" }}>Privacy Policy</Link>
                </label>
              </div>
              <button type="submit" disabled={loading || !agreed}
                className="w-full py-3.5 rounded-xl text-white transition-colors"
                style={{ background: loading || !agreed ? "#f18090" : "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                {loading ? "Creating account…" : "Create account"}
              </button>
            </form>
          )}

          {step === "verify" && (
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ background: "#f1eee6" }}>
                <span style={{ fontSize: 28 }}>📧</span>
              </div>
              <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d" }}>Verify your account</h1>
              <p className="mb-7" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", maxWidth: 340 }}>
                We sent a 6-digit code to <strong style={{ color: "#0f1b2d" }}>{email}</strong>. Enter it below.
              </p>
              <div className="flex gap-3 mb-6">
                {otp.map((val, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => updateOtp(i, e.target.value)}
                    className="w-12 h-14 text-center rounded-xl border-2 outline-none text-xl font-bold transition-colors focus:border-[#f12236]"
                    style={{ fontFamily: "Sora, sans-serif", color: "#0f1b2d", borderColor: val ? "#f12236" : "#d8dee3", background: "#fff" }}
                  />
                ))}
              </div>
              <button onClick={handleOTP} disabled={loading || otp.join("").length < 6}
                className="w-full py-3.5 rounded-xl text-white max-w-xs transition-colors"
                style={{ background: loading || otp.join("").length < 6 ? "#f18090" : "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                {loading ? "Verifying…" : "Verify & continue"}
              </button>
              <button className="mt-4 text-[#5c6b7a] hover:text-[#f12236]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 500 }}
                onClick={() => {}}>
                Resend code
              </button>
              <p className="mt-3" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>
                For demo purposes, enter any 6 digits.
              </p>
            </div>
          )}

          <p className="text-center mt-6" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#f12236", fontWeight: 600, textDecoration: "none" }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
