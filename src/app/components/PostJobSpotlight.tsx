import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router";

const ALL_TRADES = ["Electrical", "Plumbing", "Tiling", "Masonry", "Construction", "Solar", "General repairs"];

export function PostJobSpotlight() {
  const navigate = useNavigate();
  const [selectedTrades, setSelectedTrades] = useState<string[]>(["Electrical"]);
  const [description, setDescription] = useState("Rewire two rooms and install new distribution board…");
  const [location, setLocation] = useState("Lekki Phase 1, Lagos");
  const [submitted, setSubmitted] = useState(false);

  const toggleTrade = (trade: string) => {
    setSelectedTrades((prev) =>
      prev.includes(trade) ? prev.filter((t) => t !== trade) : [...prev, trade]
    );
  };

  const handleSubmit = () => {
    if (selectedTrades.length > 0 && description && location) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="bg-[#0f1b2d]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-24 py-16 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          {/* Left copy */}
          <div className="flex-1 py-16 lg:py-20">
            {/* Eyebrow */}
            <p className="mb-4" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "rgba(255,255,255,0.85)", letterSpacing: "0.72px", textTransform: "uppercase" }}>
              Post a job
            </p>

            <h2 className="mb-4" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(22px, 2.5vw, 30px)", color: "#fff", lineHeight: 1.15 }}>
              Not sure who to hire? Let pros<br />come to you.
            </h2>

            <p className="mb-6 max-w-[420px]" style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15.5, color: "rgba(255,255,255,0.68)", lineHeight: 1.55 }}>
              Describe your job once and receive quotes from multiple verified pros in your trade — compare price, rating and availability before you choose.
            </p>

            <ul className="mb-8 flex flex-col gap-3">
              {[
                "Free to post, no obligation to hire",
                "Quotes from licensed pros only",
                "Average first response in 22 minutes",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-[#f12236] shrink-0" />
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => navigate("/post-job")}
              className="bg-[#f12236] text-white px-6 py-3.5 rounded-lg hover:bg-[#d91e2e] transition-colors"
              style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}
            >
              Post your job
            </button>
          </div>

          {/* Right form */}
          <div className="lg:flex-1 w-full max-w-md lg:max-w-none lg:py-10 lg:pl-14">
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <CheckCircle2 size={56} className="text-[#1c8a5e]" />
                  <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d", textAlign: "center" }}>
                    Job posted!
                  </h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15, color: "#5c6b7a", textAlign: "center" }}>
                    Verified pros in your area will send quotes shortly.
                  </p>
                </div>
              ) : (
                <>
                  {/* Trade chips */}
                  <div className="mb-5">
                    <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12.5, color: "#5c6b7a", display: "block", marginBottom: 8 }}>
                      What trade do you need?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ALL_TRADES.map((trade) => (
                        <button
                          key={trade}
                          onClick={() => toggleTrade(trade)}
                          className="px-3 py-1.5 rounded-full text-sm transition-colors"
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 600,
                            fontSize: 12.5,
                            background: selectedTrades.includes(trade) ? "#f12236" : "#f1eee6",
                            color: selectedTrades.includes(trade) ? "#fff" : "#1e2d45",
                          }}
                        >
                          {trade}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-5">
                    <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12.5, color: "#5c6b7a", display: "block", marginBottom: 6 }}>
                      Describe the job
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      className="w-full bg-[#faf8f4] border border-[#d8dee3] rounded-lg px-4 py-3 outline-none focus:border-[#0f1b2d] resize-none transition-colors"
                      style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "#0f1b2d", lineHeight: 1.55 }}
                    />
                  </div>

                  {/* Location */}
                  <div className="mb-6">
                    <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12.5, color: "#5c6b7a", display: "block", marginBottom: 6 }}>
                      Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-[#faf8f4] border border-[#d8dee3] rounded-lg px-4 py-3.5 outline-none focus:border-[#0f1b2d] transition-colors"
                      style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "#0f1b2d" }}
                    />
                  </div>

                  <button
                    onClick={() => navigate("/post-job")}
                    className="w-full bg-[#f12236] text-white py-4 rounded-lg hover:bg-[#d91e2e] transition-colors"
                    style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}
                  >
                    Get quotes from pros
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
