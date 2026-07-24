import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { useNavigate } from "react-router";
import { TRADES, NIGERIA_STATES, NIGERIA_STATE_CITIES } from "../data/nigeriaLocations";
import imgHero from "../../imports/image.png";

const WHEN_OPTIONS = ["As soon as possible", "Within 24 hours", "Within a week", "This month", "Flexible"];

const trustPoints = [
  "Licensed & certified",
  "Background-checked",
  "Secure in-app payment",
  "Dispute support",
  "Rated by real customers",
];

function SearchWidget() {
  const navigate = useNavigate();
  const [trade, setTrade] = useState("Electrician");
  const [state, setState] = useState("Lagos");
  const [city, setCity] = useState("Lekki");
  const [when, setWhen] = useState("As soon as possible");
  const [openField, setOpenField] = useState<string | null>(null);

  const toggle = (field: string) => setOpenField(openField === field ? null : field);
  const cities = NIGERIA_STATE_CITIES[state] || [];

  const handleSearch = () => {
    const params = new URLSearchParams({ trade, state });
    if (city) params.set("city", city);
    navigate(`/search?${params.toString()}`);
    setOpenField(null);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl flex flex-col lg:flex-row items-stretch w-full max-w-3xl overflow-visible relative">
      {/* Trade */}
      <div className="relative flex-1">
        <button
          onClick={() => toggle("trade")}
          className="flex flex-col items-start gap-0.5 px-6 py-4 w-full text-left hover:bg-gray-50 rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none transition-colors border-b lg:border-b-0 lg:border-r border-[rgba(0,0,0,0.12)]"
        >
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#5c6b7a", textTransform: "uppercase", letterSpacing: "0.33px" }}>Trade</span>
          <span className="flex items-center gap-6" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>
            {trade}
            <ChevronDown size={20} className={`transition-transform text-[#0f1b2d] ${openField === "trade" ? "rotate-180" : ""}`} />
          </span>
        </button>
        {openField === "trade" && (
          <div className="absolute top-full left-0 mt-2 bg-white border border-[#d8dee3] rounded-xl shadow-xl py-2 min-w-[180px] z-50 max-h-60 overflow-y-auto">
            {TRADES.map((t) => (
              <button key={t} onClick={() => { setTrade(t); setOpenField(null); }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#f1eee6] transition-colors ${trade === t ? "text-[#f12236] font-semibold" : "text-[#0f1b2d]"}`}
                style={{ fontFamily: "Inter, sans-serif" }}>
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Location */}
      <div className="relative flex-1">
        <button
          onClick={() => toggle("location")}
          className="flex flex-col items-start gap-0.5 px-6 py-4 w-full text-left hover:bg-gray-50 transition-colors border-b lg:border-b-0 lg:border-r border-[rgba(0,0,0,0.12)]"
        >
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#5c6b7a", textTransform: "uppercase", letterSpacing: "0.33px" }}>Location</span>
          <span className="flex items-center gap-6" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>
            <span className="truncate max-w-[120px]">{city}, {state}</span>
            <ChevronDown size={20} className={`transition-transform text-[#0f1b2d] shrink-0 ${openField === "location" ? "rotate-180" : ""}`} />
          </span>
        </button>
        {openField === "location" && (
          <div className="absolute top-full left-0 mt-2 bg-white border border-[#d8dee3] rounded-xl shadow-xl py-3 px-3 min-w-[240px] z-50 max-h-72 overflow-y-auto">
            <p className="text-[11px] text-[#5c6b7a] uppercase tracking-wider mb-2 px-1" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600 }}>State</p>
            <select value={state} onChange={(e) => { setState(e.target.value); setCity(""); }}
              className="w-full px-2 py-2 rounded-lg border mb-3 outline-none text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#0f1b2d", borderColor: "#d8dee3" }}>
              {NIGERIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <p className="text-[11px] text-[#5c6b7a] uppercase tracking-wider mb-2 px-1" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600 }}>City</p>
            {cities.map((c) => (
              <button key={c} onClick={() => { setCity(c); setOpenField(null); }}
                className={`w-full text-left py-1.5 px-2 rounded-lg text-sm hover:bg-[#f1eee6] transition-colors ${city === c ? "text-[#f12236] font-semibold" : "text-[#0f1b2d]"}`}
                style={{ fontFamily: "Inter, sans-serif" }}>
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* When */}
      <div className="relative flex-1">
        <button
          onClick={() => toggle("when")}
          className="flex flex-col items-start gap-0.5 px-6 py-4 w-full text-left hover:bg-gray-50 transition-colors"
        >
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#5c6b7a", textTransform: "uppercase", letterSpacing: "0.33px" }}>When</span>
          <span className="flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>
            <span className="truncate max-w-[130px]">{when}</span>
            <ChevronDown size={20} className={`transition-transform text-[#0f1b2d] shrink-0 ${openField === "when" ? "rotate-180" : ""}`} />
          </span>
        </button>
        {openField === "when" && (
          <div className="absolute top-full left-0 mt-2 bg-white border border-[#d8dee3] rounded-xl shadow-xl py-2 min-w-[200px] z-50">
            {WHEN_OPTIONS.map((w) => (
              <button key={w} onClick={() => { setWhen(w); setOpenField(null); }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#f1eee6] transition-colors ${when === w ? "text-[#f12236] font-semibold" : "text-[#0f1b2d]"}`}
                style={{ fontFamily: "Inter, sans-serif" }}>
                {w}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Find pros button */}
      <button
        onClick={handleSearch}
        className="bg-[#f12236] text-white flex items-center justify-center gap-3 px-8 py-4 rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none hover:bg-[#d91e2e] transition-colors shrink-0"
        style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}
      >
        Find pros
        <Search size={20} />
      </button>

      {openField && (
        <div className="fixed inset-0 z-40" onClick={() => setOpenField(null)} />
      )}
    </div>
  );
}

export function Hero() {
  const navigate = useNavigate();

  return (
    <>
      <section className="bg-white relative overflow-hidden min-h-[500px]">
        <div className="max-w-[1440px] mx-auto relative">
          {/* Hero image - right side */}
          <div className="hidden lg:block absolute right-0 top-0 w-[54%] h-[530px]">
            <img src={imgHero} alt="Skilled professional at work" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" style={{ background: "linear-gradient(to right, white 0%, rgba(255,255,255,0.3) 20%, transparent 50%)" }} />
          </div>

          {/* Hero content */}
          <div className="relative z-10 px-6 lg:px-20 pt-12 pb-0 lg:pt-16">
            {/* Eyebrow */}
            <div className="mb-5">
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "#f12236", letterSpacing: "0.72px", textTransform: "uppercase" }}>
                VERIFIED · LICENCED · TRUSTED
              </span>
            </div>

            {/* Headline */}
            <h1 className="mb-6 max-w-[560px]" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.08, letterSpacing: "-1.12px", color: "#100f0f" }}>
              Technical repairs{" "}
              <span style={{ color: "#f12236" }}>done right.</span>
            </h1>

            {/* Lead */}
            <p className="max-w-[400px] mb-8" style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 17.5, lineHeight: 1.55, color: "rgba(34,31,31,0.68)" }}>
              Find licensed electricians, plumbers, masons, tilers, and other skilled professionals—all background-checked, verified, and ready to get the job done right.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-14 lg:mb-16">
              <button
                onClick={() => navigate("/search")}
                className="bg-[#f12236] text-white px-6 py-3.5 rounded-lg hover:bg-[#d91e2e] transition-colors"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, height: 52 }}
              >
                Find a professional
              </button>
              <button
                onClick={() => navigate("/become-pro")}
                className="px-6 py-3.5 rounded-lg border border-[rgba(88,82,82,0.4)] text-[#100f0f] hover:border-[#0f1b2d] hover:bg-gray-50 transition-colors"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, height: 52 }}
              >
                Become a professional
              </button>
            </div>
          </div>

          {/* Mobile hero image */}
          <div className="lg:hidden mx-6 mb-6 rounded-2xl overflow-hidden h-[260px]">
            <img src={imgHero} alt="Skilled professional at work" className="w-full h-full object-cover object-top" />
          </div>

          {/* Search widget */}
          <div className="relative z-10 px-6 lg:px-20 pb-10">
            <SearchWidget />
          </div>

          {/* Stats */}
          <div className="relative z-10 px-6 lg:px-24 pb-12">
            <div className="flex flex-wrap gap-8 lg:gap-10">
              {[
                { value: "12,400+", label: "verified professionals" },
                { value: "38,000+", label: "jobs completed" },
                { value: "22 min", label: "average first response" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#100f0f", lineHeight: 1.55 }}>{stat.value}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 13, color: "rgba(41,38,38,0.55)" }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="bg-white border-b border-[#d8dee3] overflow-x-auto">
        <div className="max-w-[1440px] mx-auto px-6 py-5">
          <div className="flex items-center justify-center gap-8 lg:gap-24 min-w-max mx-auto">
            {trustPoints.map((point) => (
              <div key={point} className="flex items-center gap-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#1c8a5e] shrink-0" />
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#1e2d45" }}>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
