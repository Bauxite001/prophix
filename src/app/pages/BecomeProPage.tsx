import { Link } from "react-router";
import { Check, ArrowRight, Star, Shield, CreditCard, BarChart3 } from "lucide-react";

const steps = [
  { n: "01", title: "Create your profile", desc: "Sign up and build a professional profile. Add your trade, experience, certifications, and portfolio photos." },
  { n: "02", title: "Get verified", desc: "Submit your government ID, trade licence, and certifications. Our team reviews and approves within 48 hours." },
  { n: "03", title: "Receive job requests", desc: "Customers in your area see your profile and send job requests. You can also browse and apply to posted jobs." },
  { n: "04", title: "Complete the work", desc: "Accept the job, agree on the details, complete the work to Prophix standards, and collect your payment." },
  { n: "05", title: "Build your reputation", desc: "Every completed job builds your rating and review history, unlocking more customers and higher-paying jobs." },
];

const benefits = [
  { Icon: Star, title: "Steady work pipeline", desc: "Access thousands of customers actively looking for your trade." },
  { Icon: Shield, title: "Secure payments", desc: "Always get paid. Prophix holds funds until job completion." },
  { Icon: CreditCard, title: "Fast payouts", desc: "Withdraw to your Nigerian bank account within 1–2 business days." },
  { Icon: BarChart3, title: "Track your growth", desc: "Dashboard with earnings, reviews, and job history at a glance." },
];

const earnings = [
  { trade: "Electrician", low: "₦80,000", high: "₦200,000", per: "month" },
  { trade: "Plumber", low: "₦65,000", high: "₦150,000", per: "month" },
  { trade: "Solar Installer", low: "₦100,000", high: "₦350,000", per: "month" },
  { trade: "Mason", low: "₦70,000", high: "₦180,000", per: "month" },
];

export function BecomeProPage() {
  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      {/* Hero */}
      <section className="bg-white border-b border-[#d8dee3] py-16 lg:py-24 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-5 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>Become a Professional</span>
          </div>
          <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "#f12236", letterSpacing: "0.72px", textTransform: "uppercase" }} className="block mb-4">
                For Tradespeople
              </span>
              <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 52px)", color: "#0f1b2d", lineHeight: 1.08, letterSpacing: "-0.5px" }}>
                Grow your trade business with Prophix
              </h1>
              <p className="mt-4 mb-8" style={{ fontFamily: "Inter, sans-serif", fontSize: 16.5, color: "#5c6b7a", lineHeight: 1.6 }}>
                Join over 12,400 verified professionals earning consistently on Nigeria's leading technical trades marketplace. Free to join — you only pay when you get paid.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup" className="flex items-center gap-2 px-7 py-4 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
                  style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                  Join for free <ArrowRight size={16} />
                </Link>
                <Link to="/how-it-works" className="flex items-center gap-2 px-7 py-4 rounded-xl border no-underline hover:bg-[#f1eee6] transition-colors"
                  style={{ borderColor: "#0f1b2d", color: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                  How it works
                </Link>
              </div>
              <div className="flex flex-wrap gap-5 mt-7">
                {["Free to join", "No monthly fees", "Fast payouts", "Nationwide reach"].map((p) => (
                  <div key={p} className="flex items-center gap-2">
                    <Check size={15} color="#1c8a5e" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14, color: "#0f1b2d" }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="rounded-3xl overflow-hidden h-80">
                <img src="https://images.unsplash.com/photo-1776597172706-08d4ef926a56?w=800" alt="Professional tradesperson"
                  className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-20 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-center mb-12" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 34px)", color: "#0f1b2d" }}>Why join Prophix?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(({ Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl border border-[#d8dee3] p-6 hover:shadow-md transition-shadow text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "#f1eee6" }}>
                  <Icon size={22} color="#f12236" />
                </div>
                <h3 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15.5, color: "#0f1b2d" }}>{title}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.55 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings */}
      <section className="py-14 lg:py-20 px-6 lg:px-20" style={{ background: "#0f1b2d" }}>
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-center mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 34px)", color: "#fff" }}>
            How much can you earn?
          </h2>
          <p className="text-center mb-10" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "rgba(255,255,255,0.55)" }}>
            Based on average earnings of active Prophix professionals.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {earnings.map(({ trade, low, high, per }) => (
              <div key={trade} className="bg-[rgba(255,255,255,0.07)] rounded-2xl p-5 border border-[rgba(255,255,255,0.1)]">
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236", textTransform: "uppercase", letterSpacing: "0.5px" }} className="mb-2">{trade}</p>
                <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#fff", lineHeight: 1.1 }}>{low} – {high}</p>
                <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.45)" }}>per {per}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-5" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
            Earnings vary by trade, location, experience, and availability. These are indicative ranges only.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 lg:py-20 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-center mb-12" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 34px)", color: "#0f1b2d" }}>Getting started is easy</h2>
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            {steps.map(({ n, title, desc }) => (
              <div key={n} className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "#f12236" }}>
                  <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 16, color: "#fff" }}>{n}</span>
                </div>
                <div>
                  <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#0f1b2d" }}>{title}</h3>
                  <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a", lineHeight: 1.55 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
              style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
              Create your free profile <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
