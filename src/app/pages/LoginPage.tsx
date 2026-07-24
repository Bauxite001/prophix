import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useApp, UserRole } from "../context/AppContext";
import imgLogo from "figma:asset/12a297a061485bfaaf5b05e36d90f75d74713f62.png";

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

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const ok = login(email, password, role);
    setLoading(false);
    if (ok) {
      navigate(role === "pro" ? "/dashboard/pro" : "/dashboard/customer");
    } else {
      setError("Invalid email or password.");
    }
  };

  const useDemoCredentials = (demoRole: UserRole) => {
    setRole(demoRole);
    setEmail(demoRole === "customer" ? "demo.customer@prophix.ng" : "demo.pro@prophix.ng");
    setPassword("Demo@1234");
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#faf8f4" }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex flex-col justify-between p-12 w-[46%] shrink-0"
        style={{ background: "#0f1b2d" }}
      >
        <Logo />
        <div>
          <div className="mb-4" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "#f12236", letterSpacing: "0.72px", textTransform: "uppercase" }}>
            VERIFIED · LICENCED · TRUSTED
          </div>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 38, color: "#fff", lineHeight: 1.12, letterSpacing: "-0.5px" }}>
            Nigeria's marketplace for verified technical professionals
          </h2>
          <p className="mt-4" style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 16, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
            Over 12,400 licensed electricians, plumbers, masons, tilers and more — serving all 36 states.
          </p>
          <div className="flex flex-col gap-3 mt-8">
            {["Licensed & background-checked professionals", "Secure in-app payments", "Dispute support & guarantees", "Available nationwide across Nigeria"].map((point) => (
              <div key={point} className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(241,34,54,0.2)" }}>
                  <span className="w-2 h-2 rounded-full bg-[#f12236]" />
                </span>
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14, color: "rgba(255,255,255,0.75)" }}>{point}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)" }}>© 2026 Prophix Handyman. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="lg:hidden mb-8">
          <Logo />
        </div>

        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 text-[#5c6b7a] hover:text-[#0f1b2d] mb-8 no-underline" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14 }}>
            <ArrowLeft size={16} /> Back to home
          </Link>

          <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 28, color: "#0f1b2d" }}>Welcome back</h1>
          <p className="mb-7" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a" }}>Sign in to your Prophix account</p>

          {/* Role toggle */}
          <div className="flex rounded-xl p-1 mb-6" style={{ background: "#f1eee6" }}>
            {(["customer", "pro"] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className="flex-1 py-2.5 rounded-lg transition-all"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  background: role === r ? "#fff" : "transparent",
                  color: role === r ? "#0f1b2d" : "#5c6b7a",
                  boxShadow: role === r ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                }}
              >
                {r === "customer" ? "Customer" : "Professional"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3", background: "#fff" }}
              />
            </div>
            <div>
              <div className="flex justify-between mb-1.5">
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>Password</label>
                <Link to="/forgot-password" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#f12236", textDecoration: "none", fontWeight: 500 }}>Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors pr-12"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3", background: "#fff" }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5c6b7a]">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="w-4 h-4 accent-[#f12236]" />
              <label htmlFor="remember" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>Remember me for 30 days</label>
            </div>

            {error && (
              <div className="px-4 py-3 rounded-xl" style={{ background: "#fef2f2", border: "1px solid #fecaca" }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#dc2626" }}>{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl text-white transition-colors"
              style={{ background: loading ? "#f18090" : "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="text-center mt-5" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>
            Don't have an account?{" "}
            <Link to="/signup" style={{ color: "#f12236", fontWeight: 600, textDecoration: "none" }}>Create one</Link>
          </p>

          {/* Demo credentials */}
          <div className="mt-8 rounded-2xl p-5" style={{ background: "#f8f7f4", border: "1px solid #e8e4dc" }}>
            <p className="mb-3" style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d" }}>Demo Login</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { role: "customer" as UserRole, label: "Customer Demo", email: "demo.customer@prophix.ng" },
                { role: "pro" as UserRole, label: "Professional Demo", email: "demo.pro@prophix.ng" },
              ].map((demo) => (
                <button
                  key={demo.role}
                  onClick={() => useDemoCredentials(demo.role)}
                  className="flex flex-col items-start p-3 rounded-xl border hover:border-[#f12236] transition-colors text-left"
                  style={{ background: "#fff", borderColor: "#d8dee3" }}
                >
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{demo.label}</span>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a", marginTop: 2 }}>{demo.email}</span>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#5c6b7a" }}>Demo@1234</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
