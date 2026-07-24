import { Link } from "react-router";
import { ArrowRight, Shield, Users, MapPin, Award } from "lucide-react";

const stats = [
  { value: "12,400+", label: "Verified professionals" },
  { value: "38,000+", label: "Jobs completed" },
  { value: "36", label: "States covered" },
  { value: "4.8/5", label: "Average rating" },
];

const team = [
  { name: "Adewale Osei", role: "Co-founder & CEO", img: "https://images.unsplash.com/photo-1776597172706-08d4ef926a56?w=200" },
  { name: "Chidinma Nwosu", role: "Co-founder & CTO", img: "https://images.unsplash.com/photo-1773844389459-110d2b5e18e2?w=200" },
  { name: "Babatunde Kareem", role: "Head of Operations", img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=200" },
];

const values = [
  { Icon: Shield, title: "Trust & Verification", desc: "Every professional on Prophix is background-checked, licensed, and verified. We don't compromise on trust." },
  { Icon: Users, title: "Nigerian-First", desc: "Built for Nigeria. We understand the local market, culture, and challenges facing tradespeople and customers alike." },
  { Icon: MapPin, title: "Nationwide Access", desc: "From Lagos to Maiduguri, Prophix operates across all 36 states and the FCT — because great work isn't limited to one city." },
  { Icon: Award, title: "Quality Standards", desc: "We set and enforce professional standards, so customers always receive high-quality, reliable work." },
];

export function AboutPage() {
  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      {/* Hero */}
      <section className="bg-white border-b border-[#d8dee3] py-16 lg:py-24 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-5 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>About Us</span>
          </div>
          <div className="max-w-3xl">
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "#f12236", letterSpacing: "0.72px", textTransform: "uppercase" }} className="block mb-4">
              Our story
            </span>
            <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 54px)", color: "#0f1b2d", lineHeight: 1.08, letterSpacing: "-0.5px" }}>
              Building Nigeria's most trusted trades marketplace
            </h1>
            <p className="mt-5" style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "#5c6b7a", lineHeight: 1.6 }}>
              Prophix was founded with a simple belief: finding a reliable, licensed tradesperson in Nigeria shouldn't be difficult, expensive, or risky. We're changing that.
            </p>
          </div>
        </div>
      </section>

      {/* Image + Story */}
      <section className="py-16 lg:py-20 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="rounded-3xl overflow-hidden h-80 lg:h-[480px]">
                <img
                  src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800"
                  alt="Nigerian construction professional"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="mb-5" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 34px)", color: "#0f1b2d", lineHeight: 1.15 }}>
                Why we built Prophix
              </h2>
              <div className="flex flex-col gap-4" style={{ fontFamily: "Inter, sans-serif", fontSize: 15.5, color: "#5c6b7a", lineHeight: 1.65 }}>
                <p>Nigeria has millions of skilled tradespeople — electricians, plumbers, masons, tilers, and more — yet customers struggle to find verified professionals they can trust. Meanwhile, skilled professionals struggle to find consistent work.</p>
                <p>We built Prophix to solve both problems at once. By creating a structured marketplace exclusively for technical trades, we give customers access to verified, licensed professionals and give tradespeople a reliable platform to grow their businesses.</p>
                <p>Our focus is intentional: we serve only technical trades. No hairdressers, no laundry services — just the licensed craftspeople who keep Nigeria's homes, businesses, and infrastructure running.</p>
              </div>
              <Link to="/how-it-works" className="flex items-center gap-2 mt-6 no-underline hover:gap-3 transition-all" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: "#f12236" }}>
                How Prophix works <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 px-6 lg:px-20" style={{ background: "#0f1b2d" }}>
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", color: "#f12236", lineHeight: 1.1 }}>{s.value}</p>
                <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-20 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="mb-12 text-center" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 34px)", color: "#0f1b2d" }}>Our values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl border border-[#d8dee3] p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "#f1eee6" }}>
                  <Icon size={22} color="#f12236" />
                </div>
                <h3 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>{title}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.55 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-20 px-6 lg:px-20" style={{ background: "#fff" }}>
        <div className="max-w-[1440px] mx-auto">
          <h2 className="mb-12 text-center" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 34px)", color: "#0f1b2d" }}>Meet the team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map((m) => (
              <div key={m.name} className="text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-2 border-[#d8dee3]">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>{m.name}</p>
                <p className="mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a" }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-6 lg:px-20" style={{ background: "#faf8f4" }}>
        <div className="max-w-[1440px] mx-auto text-center">
          <h2 className="mb-4" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 32px)", color: "#0f1b2d" }}>Ready to get started?</h2>
          <p className="mb-8 mx-auto max-w-md" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a" }}>Join thousands of Nigerians finding trusted professionals on Prophix.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/search" className="px-8 py-3.5 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
              style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
              Find a professional
            </Link>
            <Link to="/become-pro" className="px-8 py-3.5 rounded-xl border no-underline hover:bg-[#f1eee6] transition-colors"
              style={{ borderColor: "#0f1b2d", color: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
              Become a professional
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
