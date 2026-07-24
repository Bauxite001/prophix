import { Link } from "react-router";
import { Zap, Droplets, Layers, Grid3x3, HardHat, Wrench, Sun, Paintbrush, TreePine, Wind, Hammer, Building, ChevronRight, ArrowRight } from "lucide-react";

const trades = [
  { name: "Electrical", Icon: Zap, count: "2,340", desc: "Wiring, panels, solar, CCTV, inverters, and all electrical installations.", color: "#fef3c7", iconColor: "#d97706" },
  { name: "Plumbing", Icon: Droplets, count: "1,980", desc: "Pipe repairs, water heaters, borehole pumps, and bathroom installations.", color: "#dbeafe", iconColor: "#2563eb" },
  { name: "Masonry", Icon: Layers, count: "1,110", desc: "Block laying, plastering, screeding, and structural brickwork.", color: "#fce7f3", iconColor: "#be185d" },
  { name: "Tiling", Icon: Grid3x3, count: "1,460", desc: "Floor and wall tiling, wet rooms, mosaics, and large-format tiles.", color: "#d1fae5", iconColor: "#059669" },
  { name: "Construction", Icon: HardHat, count: "870", desc: "Full builds, extensions, roofing, drainage, and site management.", color: "#fff7ed", iconColor: "#ea580c" },
  { name: "General Repairs", Icon: Wrench, count: "2,010", desc: "Handyman services, fixtures, painting touch-ups, and quick fixes.", color: "#f3f4f6", iconColor: "#374151" },
  { name: "Solar Installation", Icon: Sun, count: "640", desc: "Off-grid and hybrid solar system design, supply, and installation.", color: "#fef9c3", iconColor: "#ca8a04" },
  { name: "Painting", Icon: Paintbrush, count: "1,120", desc: "Interior and exterior painting, texture finishes, and waterproofing.", color: "#ede9fe", iconColor: "#7c3aed" },
  { name: "Carpentry", Icon: TreePine, count: "890", desc: "Custom furniture, fitted wardrobes, door frames, and roofing frameworks.", color: "#ffedd5", iconColor: "#c2410c" },
  { name: "HVAC", Icon: Wind, count: "430", desc: "Air conditioning installation, servicing, and duct systems.", color: "#cffafe", iconColor: "#0891b2" },
  { name: "Welding", Icon: Hammer, count: "360", desc: "Gates, metal structures, fabrication, and structural steel works.", color: "#fee2e2", iconColor: "#dc2626" },
  { name: "Building Maintenance", Icon: Building, count: "510", desc: "Routine maintenance, repairs, inspections, and facility management.", color: "#f0fdf4", iconColor: "#16a34a" },
];

export function TradesPage() {
  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      {/* Hero */}
      <div className="bg-white border-b border-[#d8dee3] py-14 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>All Trades</span>
          </div>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "#f12236", letterSpacing: "0.72px", textTransform: "uppercase" }} className="block mb-3">
            Technical Trades Only
          </span>
          <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 46px)", color: "#0f1b2d", lineHeight: 1.1 }}>
            Browse all trade categories
          </h1>
          <p className="mt-3 max-w-2xl" style={{ fontFamily: "Inter, sans-serif", fontSize: 16.5, color: "#5c6b7a", lineHeight: 1.55 }}>
            Prophix connects you with licensed, verified professionals across Nigeria's technical trades. No personal services — only skilled craftsmen for construction, electrical, plumbing, and more.
          </p>
          <div className="flex gap-4 mt-6">
            <Link to="/search" className="flex items-center gap-2 px-6 py-3 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
              style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14.5 }}>
              Find a professional <ArrowRight size={16} />
            </Link>
            <Link to="/post-job" className="flex items-center gap-2 px-6 py-3 rounded-xl border no-underline hover:bg-[#f1eee6] transition-colors"
              style={{ borderColor: "#0f1b2d", color: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14.5 }}>
              Post a job
            </Link>
          </div>
        </div>
      </div>

      {/* Trade grid */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trades.map(({ name, Icon, count, desc, color, iconColor }) => (
            <Link
              key={name}
              to={`/search?trade=${encodeURIComponent(name)}`}
              className="no-underline group"
            >
              <div className="bg-white rounded-2xl border border-[#d8dee3] p-6 hover:border-[#f12236] hover:shadow-lg transition-all duration-200 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: color }}>
                    <Icon size={24} color={iconColor} />
                  </div>
                  <ChevronRight size={18} className="text-[#d8dee3] group-hover:text-[#f12236] transition-colors mt-1" />
                </div>
                <h3 className="mb-1" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#0f1b2d" }}>{name}</h3>
                <p className="flex-1 mb-3" style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.55 }}>{desc}</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236" }}>{count} professionals</p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-14 rounded-3xl p-8 lg:p-12" style={{ background: "#0f1b2d" }}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(22px, 3vw, 30px)", color: "#fff", lineHeight: 1.2 }}>
                Don't see your trade?
              </h2>
              <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>
                Post a job and describe what you need — our team will match you with the right professional.
              </p>
            </div>
            <Link to="/post-job"
              className="flex items-center gap-2 px-7 py-4 rounded-xl text-white no-underline shrink-0 hover:bg-[#d91e2e] transition-colors"
              style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
              Post a job <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
