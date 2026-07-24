import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Check } from "lucide-react";
import imgLogo from "figma:asset/12a297a061485bfaaf5b05e36d90f75d74713f62.png";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12" style={{ background: "#faf8f4" }}>
      <Link to="/" className="flex items-center gap-2.5 no-underline mb-12">
        <img src={imgLogo} alt="Prophix" style={{ width: 34, height: 34, objectFit: "contain" }} />
        <div className="flex flex-col" style={{ gap: 2.5 }}>
          <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 19, color: "#0f1b2d", lineHeight: "19px" }}>Prophix</span>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 10, color: "#5c6b7a", letterSpacing: "0.8px", textTransform: "uppercase", lineHeight: "10px" }}>Handyman</span>
        </div>
      </Link>

      <div className="w-full max-w-md">
        <Link to="/login" className="flex items-center gap-2 text-[#5c6b7a] hover:text-[#0f1b2d] mb-8 no-underline" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14 }}>
          <ArrowLeft size={16} /> Back to sign in
        </Link>

        {!sent ? (
          <>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: "#f1eee6" }}>
              <span style={{ fontSize: 24 }}>🔑</span>
            </div>
            <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 28, color: "#0f1b2d" }}>Forgot password?</h1>
            <p className="mb-8" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.6 }}>
              No worries! Enter the email address you registered with and we'll send you a reset link.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Email address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3", background: "#fff" }} />
              </div>
              <button type="submit" disabled={loading || !email}
                className="w-full py-3.5 rounded-xl text-white transition-colors"
                style={{ background: loading || !email ? "#f18090" : "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                {loading ? "Sending link…" : "Send reset link"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "#d1fae5" }}>
              <Check size={28} color="#1c8a5e" strokeWidth={2.5} />
            </div>
            <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d" }}>Check your email</h1>
            <p className="mb-8" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.6 }}>
              We've sent a password reset link to <strong style={{ color: "#0f1b2d" }}>{email}</strong>. It expires in 30 minutes.
            </p>
            <button onClick={() => setSent(false)}
              className="text-[#f12236] hover:underline"
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14 }}>
              Didn't receive it? Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
