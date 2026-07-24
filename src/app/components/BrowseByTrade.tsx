import { useState } from "react";
import { Zap, Droplets, Layers, Grid3x3, HardHat, Wrench, ChevronRight, Sun, Paintbrush, Wind } from "lucide-react";
import { useNavigate } from "react-router";

const categories = [
  { name: "Electrical", pros: "2,340", Icon: Zap },
  { name: "Plumbing", pros: "1,980", Icon: Droplets },
  { name: "Masonry", pros: "1,110", Icon: Layers },
  { name: "Tiling", pros: "1,460", Icon: Grid3x3 },
  { name: "Construction", pros: "870", Icon: HardHat },
  { name: "General Repairs", pros: "2,010", Icon: Wrench },
  { name: "Solar Installation", pros: "640", Icon: Sun },
  { name: "Painting", pros: "1,120", Icon: Paintbrush },
  { name: "HVAC", pros: "430", Icon: Wind },
];

export function BrowseByTrade() {
  const navigate = useNavigate();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-20 px-6 lg:px-20 max-w-[1440px] mx-auto">
      {/* Section head */}
      <div className="flex items-end justify-between mb-10 lg:mb-12">
        <div className="max-w-lg">
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 31px)", color: "#0f1b2d", lineHeight: 1.15 }}>
            Browse by trade
          </h2>
          <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15.4, color: "#5c6b7a", lineHeight: 1.55 }}>
            Every category on Prophix is a licensed technical trade — no personal-care or general gig work.
          </p>
        </div>
        <button
          onClick={() => navigate("/trades")}
          className="flex items-center gap-1 text-[#f12236] hover:underline shrink-0 ml-8 hidden sm:flex"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14.4 }}
        >
          View all trades
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.slice(0, 6).map(({ name, pros, Icon }, idx) => (
          <button
            key={name}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => navigate(`/search?trade=${encodeURIComponent(name)}`)}
            className="group flex flex-col items-center gap-2 py-7 px-5 bg-white rounded-2xl border border-[#d8dee3] hover:border-[#f12236] hover:shadow-lg transition-all duration-200 cursor-pointer"
            style={{ transform: hoveredIdx === idx ? "translateY(-4px)" : "translateY(0)" }}
          >
            <div
              className="flex items-center justify-center rounded-2xl transition-colors duration-200"
              style={{
                width: 53,
                height: 53,
                background: hoveredIdx === idx ? "#f12236" : "#f1eee6",
              }}
            >
              <Icon size={24} color={hoveredIdx === idx ? "#fff" : "#0f1b2d"} />
            </div>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: 14.9,
                color: "#0f1b2d",
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              {name}
            </span>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12.3, color: "#5c6b7a" }}>
              {pros} pros
            </span>
          </button>
        ))}
      </div>

      {/* Mobile view all link */}
      <div className="flex justify-center mt-6 sm:hidden">
        <button
          onClick={() => navigate("/trades")}
          className="flex items-center gap-1 text-[#f12236]"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14 }}
        >
          View all trades
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
