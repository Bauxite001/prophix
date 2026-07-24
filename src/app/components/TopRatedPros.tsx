import { useState } from "react";
import { Star, ChevronRight, X } from "lucide-react";
import { useNavigate } from "react-router";
import { MOCK_PROS } from "../data/mockData";

const pros = MOCK_PROS.slice(0, 4);

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={13}
          className={i <= Math.floor(rating) ? "text-[#f59e0b] fill-[#f59e0b]" : "text-[#d8dee3] fill-[#d8dee3]"}
        />
      ))}
    </div>
  );
}

function ProCard({ pro }: { pro: typeof pros[0] }) {
  const navigate = useNavigate();
  const [requested, setRequested] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#d8dee3] overflow-hidden hover:shadow-lg transition-shadow duration-200 flex-shrink-0 w-[300px] lg:w-auto lg:flex-1">
        {/* Photo */}
        <div
          className="relative h-[220px] bg-gradient-to-br from-[#dce3ea] to-[#b9c4cf] cursor-pointer"
          onClick={() => navigate(`/pro/${pro.id}`)}
        >
          <img src={pro.img} alt={pro.name} className="w-full h-full object-cover" />
          <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1">
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12.4, color: "#1c8a5e" }}>Verified</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236", letterSpacing: "0.39px", textTransform: "uppercase" }} className="mb-1">
            {pro.trade}
          </p>
          <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17.8, color: "#0f1b2d", lineHeight: 1.15 }} className="mb-2">
            {pro.name}
          </h4>
          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={pro.rating} />
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>{pro.rating}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d8dee3]" />
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "#5c6b7a" }}>{pro.jobs} jobs</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/pro/${pro.id}`)}
              className="flex-1 py-2.5 border border-[#0f1b2d] rounded-lg text-center hover:bg-[#0f1b2d] hover:text-white transition-colors"
              style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14 }}
            >
              Profile
            </button>
            <button
              onClick={() => setRequested(!requested)}
              className={`flex-1 py-2.5 rounded-lg text-center transition-colors ${requested ? "bg-[#1c8a5e] text-white" : "bg-[#f12236] text-white hover:bg-[#d91e2e]"}`}
              style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14 }}
            >
              {requested ? "Requested ✓" : "Request"}
            </button>
          </div>
        </div>
      </div>

      {/* Profile quick-view modal */}
      {showProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowProfile(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-48">
              <img src={pro.img} alt={pro.name} className="w-full h-full object-cover" />
              <button onClick={() => setShowProfile(false)} className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow">
                <X size={18} />
              </button>
              <div className="absolute top-3 left-3 bg-white rounded-full px-3 py-1">
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12.4, color: "#1c8a5e" }}>Verified</span>
              </div>
            </div>
            <div className="p-6">
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#f12236", letterSpacing: "0.39px", textTransform: "uppercase" }} className="mb-1">{pro.trade}</p>
              <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d" }} className="mb-1">{pro.name}</h3>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 13, color: "#5c6b7a" }} className="mb-3">{pro.location}</p>
              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={pro.rating} />
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>{pro.rating}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d8dee3]" />
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "#5c6b7a" }}>{pro.jobs} jobs completed</span>
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14.5, color: "#1e2d45", lineHeight: 1.6 }} className="mb-6">{pro.bio}</p>
              <button
                onClick={() => navigate(`/pro/${pro.id}`)}
                className="w-full py-3.5 bg-[#f12236] text-white rounded-xl hover:bg-[#d91e2e] transition-colors"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}
              >
                View full profile
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function TopRatedPros() {
  const navigate = useNavigate();

  return (
    <section className="py-16 lg:py-20 px-6 lg:px-20 max-w-[1440px] mx-auto">
      {/* Section head */}
      <div className="flex items-end justify-between mb-10 lg:mb-12">
        <div className="max-w-lg">
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 32px)", color: "#0f1b2d", lineHeight: 1.15 }}>
            Top-rated pros
          </h2>
          <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 16.2, color: "#5c6b7a", lineHeight: 1.55 }}>
            Verified professionals with strong track records across Nigeria.
          </p>
        </div>
        <button
          onClick={() => navigate("/search")}
          className="flex items-center gap-1 text-[#f12236] hover:underline shrink-0 ml-8 hidden sm:flex"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15.1 }}
        >
          View all pros
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Pro cards - horizontal scroll on mobile */}
      <div className="flex gap-5 overflow-x-auto lg:grid lg:grid-cols-4 pb-4 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0 snap-x snap-mandatory lg:overflow-visible lg:snap-none">
        {pros.map((pro) => (
          <ProCard key={pro.id} pro={pro} />
        ))}
      </div>

      {/* Mobile view all */}
      <div className="flex justify-center mt-6 sm:hidden">
        <button
          onClick={() => navigate("/search")}
          className="flex items-center gap-1 text-[#f12236]"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14 }}
        >
          View all pros
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
