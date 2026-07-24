import { Link } from "react-router";
import { Search, Star, Shield, CheckCircle, ArrowRight } from "lucide-react";

const customerSteps = [
  { n: "01", Icon: Search, title: "Post a job or search", desc: "Describe what you need and where you are, or browse professionals by trade and location. It's free to post." },
  { n: "02", Icon: Star, title: "Receive quotes and compare", desc: "Verified professionals send quotes within hours. Compare prices, profiles, ratings, and past reviews." },
  { n: "03", Icon: Shield, title: "Hire and pay securely", desc: "Hire the best fit, agree on scope and price. Pay through Prophix — funds are held in escrow until the job is done." },
  { n: "04", Icon: CheckCircle, title: "Job done, leave a review", desc: "Confirm completion and release payment. Leave a review to help other customers make great choices." },
];

const proSteps = [
  { n: "01", title: "Create your profile", desc: "Sign up and build a professional profile with your trade, experience, certifications, and portfolio." },
  { n: "02", title: "Get verified", desc: "Submit your credentials. Our team reviews and approves your account within 48 hours." },
  { n: "03", title: "Receive job requests", desc: "Get notified of jobs matching your trade and location. Submit quotes or accept direct requests." },
  { n: "04", title: "Complete and get paid", desc: "Do the work, get it approved by the customer, and receive payment to your Nigerian bank account." },
];

export function HowItWorksPage() {
  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      <section className="bg-white border-b border-[#d8dee3] py-14 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>How It Works</span>
          </div>
          <h1 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 48px)", color: "#0f1b2d" }}>How Prophix works</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#5c6b7a", maxWidth: 560 }}>Simple, transparent, and built for Nigeria. Whether you're a customer or a professional, getting started takes minutes.</p>
        </div>
      </section>

      {/* For customers */}
      <section className="py-16 lg:py-20 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full text-white text-sm font-semibold" style={{ background: "#f12236", fontFamily: "Inter, sans-serif" }}>For Customers</span>
          </div>
          <h2 className="mb-10" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 32px)", color: "#0f1b2d" }}>Finding a professional is easy</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {customerSteps.map(({ n, Icon, title, desc }) => (
              <div key={n} className="bg-white rounded-2xl border border-[#d8dee3] p-6 relative">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: "#f12236" }}>
                  <Icon size={22} color="#fff" />
                </div>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 11, color: "#d8dee3", letterSpacing: "0.5px", position: "absolute", top: 20, right: 20 }}>{n}</span>
                <h3 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>{title}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.55 }}>{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/post-job" className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
              style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14.5 }}>
              Post a job <ArrowRight size={16} />
            </Link>
            <Link to="/search" className="flex items-center gap-2 px-6 py-3.5 rounded-xl border no-underline hover:bg-[#f1eee6] transition-colors"
              style={{ borderColor: "#0f1b2d", color: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14.5 }}>
              Browse professionals
            </Link>
          </div>
        </div>
      </section>

      {/* For professionals */}
      <section className="py-16 lg:py-20 px-6 lg:px-20" style={{ background: "#fff" }}>
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full text-sm font-semibold" style={{ background: "#0f1b2d", color: "#fff", fontFamily: "Inter, sans-serif" }}>For Professionals</span>
          </div>
          <h2 className="mb-10" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 32px)", color: "#0f1b2d" }}>Start earning in 4 steps</h2>
          <div className="max-w-3xl">
            {proSteps.map(({ n, title, desc }, i) => (
              <div key={n} className="flex gap-5 items-start mb-7 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "#0f1b2d" }}>
                    <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 14, color: "#fff" }}>{n}</span>
                  </div>
                  {i < proSteps.length - 1 && <div className="w-px flex-1 mt-2" style={{ background: "#d8dee3", minHeight: 24 }} />}
                </div>
                <div className="pb-6">
                  <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16.5, color: "#0f1b2d" }}>{title}</h3>
                  <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a", lineHeight: 1.55 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/become-pro" className="flex items-center gap-2 mt-4 w-fit px-6 py-3.5 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
            style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14.5 }}>
            Become a professional <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-14 px-6 lg:px-20" style={{ background: "#0f1b2d" }}>
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-center mb-10" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 32px)", color: "#fff" }}>Built on trust</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Background-checked", desc: "Every professional is identity-verified and background-screened." },
              { title: "Licensed trades only", desc: "We only accept professionals with valid trade certifications." },
              { title: "Secure payments", desc: "Escrow-protected payments released only on job completion." },
              { title: "Dispute resolution", desc: "Our team mediates and resolves any issues fairly." },
            ].map(({ title, desc }) => (
              <div key={title} className="text-center">
                <h3 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>{title}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
