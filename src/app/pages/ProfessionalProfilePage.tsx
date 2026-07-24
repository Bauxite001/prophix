import { useState } from "react";
import { Link, useParams } from "react-router";
import { Star, MapPin, Shield, Clock, ChevronLeft, MessageCircle, Heart, Share2, Check, X } from "lucide-react";
import { MOCK_PROS } from "../data/mockData";

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.floor(rating) ? "text-[#f59e0b] fill-[#f59e0b]" : "text-[#d8dee3] fill-[#d8dee3]"} />
      ))}
    </div>
  );
}

const SAMPLE_REVIEWS = [
  { id: 1, name: "Funke O.", initials: "FO", rating: 5, date: "June 2026", comment: "Excellent work! Came on time, fixed the issue quickly, and explained everything. Will definitely hire again." },
  { id: 2, name: "David A.", initials: "DA", rating: 5, date: "May 2026", comment: "Very professional and knowledgeable. The wiring was done perfectly and he cleaned up after himself." },
  { id: 3, name: "Chuka N.", initials: "CN", rating: 4, date: "April 2026", comment: "Good work overall. Slight delay in arrival but the quality of work was solid." },
];

export function ProfessionalProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [saved, setSaved] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "portfolio" | "reviews">("overview");
  const [requestSent, setRequestSent] = useState(false);
  const [jobDesc, setJobDesc] = useState("");

  const pro = MOCK_PROS.find((p) => p.id === Number(id)) || MOCK_PROS[0];

  const handleRequest = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setRequestSent(true);
    setTimeout(() => { setShowRequestModal(false); setRequestSent(false); }, 2000);
  };

  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
          <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
          <span>/</span>
          <Link to="/search" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Search</Link>
          <span>/</span>
          <span style={{ color: "#0f1b2d" }}>{pro.name}</span>
        </div>

        <div className="lg:grid lg:grid-cols-3 gap-8">
          {/* Left / main */}
          <div className="lg:col-span-2">
            {/* Profile card */}
            <div className="bg-white rounded-2xl border border-[#d8dee3] overflow-hidden mb-6">
              <div className="relative h-56 bg-gradient-to-br from-[#dce3ea] to-[#b9c4cf]">
                <img src={pro.img} alt={pro.name} className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full mb-2" style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#fff", textTransform: "uppercase", letterSpacing: "0.5px" }}>{pro.trade}</span>
                    <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#fff", lineHeight: 1.1 }}>{pro.name}</h1>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setSaved(!saved)} className="w-9 h-9 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors">
                      <Heart size={16} color="#fff" fill={saved ? "#fff" : "none"} />
                    </button>
                    <button className="w-9 h-9 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors">
                      <Share2 size={16} color="#fff" />
                    </button>
                  </div>
                </div>
                {pro.verified && (
                  <div className="absolute top-4 left-4">
                    <span className="flex items-center gap-1 bg-white/90 rounded-full px-3 py-1.5">
                      <Shield size={12} color="#1c8a5e" />
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, color: "#1c8a5e" }}>Verified</span>
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-4 mb-5">
                  <div className="flex items-center gap-1.5">
                    <StarRating rating={pro.rating} />
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>{pro.rating}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>({pro.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#5c6b7a]" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>{pro.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-[#5c6b7a]" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>{pro.yearsExp} years experience</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-5 py-4 border-y border-[#d8dee3]">
                  {[
                    { val: pro.jobs, label: "Jobs done" },
                    { val: pro.reviews, label: "Reviews" },
                    { val: `${pro.yearsExp}yr`, label: "Experience" },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>{s.val}</p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Tabs */}
                <div className="flex border-b border-[#d8dee3] mb-6">
                  {(["overview", "portfolio", "reviews"] as const).map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                      className="px-5 py-3 capitalize transition-colors border-b-2"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                        fontSize: 14,
                        borderBottomColor: activeTab === tab ? "#f12236" : "transparent",
                        color: activeTab === tab ? "#f12236" : "#5c6b7a",
                      }}>
                      {tab}
                    </button>
                  ))}
                </div>

                {activeTab === "overview" && (
                  <div>
                    <h3 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, color: "#0f1b2d" }}>About</h3>
                    <p className="mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "#1e2d45", lineHeight: 1.6 }}>{pro.bio}</p>

                    <h3 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, color: "#0f1b2d" }}>Skills & Services</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {pro.skills.map((skill) => (
                        <span key={skill} className="px-3 py-1.5 rounded-full border" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13, color: "#0f1b2d", borderColor: "#d8dee3", background: "#f9f8f5" }}>
                          {skill}
                        </span>
                      ))}
                    </div>

                    <h3 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, color: "#0f1b2d" }}>Availability</h3>
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${pro.available ? "bg-[#1c8a5e]" : "bg-[#d8dee3]"}`} />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: pro.available ? "#1c8a5e" : "#5c6b7a", fontWeight: 500 }}>
                        {pro.available ? "Available for new jobs" : "Currently unavailable"}
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "portfolio" && (
                  <div>
                    {pro.portfolio.length > 0 ? (
                      <div className="grid grid-cols-2 gap-3">
                        {pro.portfolio.map((img, i) => (
                          <div key={i} className="rounded-xl overflow-hidden h-40">
                            <img src={img} alt={`Portfolio ${i + 1}`} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-center">
                        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>No portfolio photos yet.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="flex flex-col gap-5">
                    {SAMPLE_REVIEWS.map((r) => (
                      <div key={r.id} className="border-b border-[#f1eee6] pb-5 last:border-0">
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "#f1eee6" }}>
                            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d" }}>{r.initials}</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>{r.name}</p>
                              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{r.date}</p>
                            </div>
                            <StarRating rating={r.rating} size={12} />
                          </div>
                        </div>
                        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#1e2d45", lineHeight: 1.55 }}>{r.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-[#d8dee3] p-6 sticky top-28">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d" }}>₦{pro.hourlyRate.toLocaleString()}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>per hour</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <Star size={14} className="text-[#f59e0b] fill-[#f59e0b]" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>{pro.rating}</span>
                  </div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{pro.reviews} reviews</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-5 py-2.5 px-3 rounded-xl" style={{ background: pro.available ? "#d1fae5" : "#f3f4f6" }}>
                <div className={`w-2 h-2 rounded-full ${pro.available ? "bg-[#1c8a5e]" : "bg-[#9ca3af]"}`} />
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: pro.available ? "#1c8a5e" : "#6b7280" }}>
                  {pro.available ? "Available for new jobs" : "Currently unavailable"}
                </span>
              </div>

              <button
                onClick={() => setShowRequestModal(true)}
                disabled={!pro.available}
                className="w-full py-3.5 rounded-xl text-white mb-3 transition-colors"
                style={{ background: pro.available ? "#f12236" : "#d8dee3", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                Request {pro.name.split(" ")[0]}
              </button>
              <Link to="/post-job" className="w-full py-3 rounded-xl border flex items-center justify-center no-underline hover:bg-[#f1eee6] transition-colors mb-3"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14, borderColor: "#0f1b2d", color: "#0f1b2d" }}>
                Post a job instead
              </Link>
              <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[#5c6b7a] hover:text-[#0f1b2d] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14 }}>
                <MessageCircle size={16} /> Send message
              </button>

              <div className="mt-5 pt-5 border-t border-[#d8dee3]">
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12.5, color: "#0f1b2d" }} className="mb-2">Prophix guarantees</p>
                {["Licensed & verified professional", "Secure payment protection", "Dispute resolution support"].map((g) => (
                  <div key={g} className="flex items-center gap-2 mb-1.5">
                    <Check size={13} color="#1c8a5e" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Request modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowRequestModal(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {requestSent ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "#d1fae5" }}>
                  <Check size={28} color="#1c8a5e" strokeWidth={2.5} />
                </div>
                <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d" }}>Request sent!</h3>
                <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>
                  {pro.name.split(" ")[0]} will get back to you shortly.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>Request {pro.name.split(" ")[0]}</h3>
                  <button onClick={() => setShowRequestModal(false)} className="text-[#5c6b7a] hover:text-[#0f1b2d]"><X size={20} /></button>
                </div>
                <div>
                  <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Describe your job</label>
                  <textarea value={jobDesc} onChange={(e) => setJobDesc(e.target.value)} rows={4}
                    placeholder="What needs to be done? Include any relevant details about the job…"
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] resize-none transition-colors"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }} />
                </div>
                <button onClick={handleRequest} disabled={!jobDesc.trim()}
                  className="w-full py-3.5 rounded-xl text-white mt-4 transition-colors"
                  style={{ background: jobDesc.trim() ? "#f12236" : "#f18090", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                  Send request
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
