import { Link } from "react-router";

export function BecomeProBanner() {
  return (
    <div className="px-6 lg:px-20 max-w-[1440px] mx-auto pb-16 lg:pb-24">
      <div className="bg-[#f12236] rounded-3xl px-10 lg:px-16 py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        {/* Copy */}
        <div className="max-w-[540px]">
          <p className="mb-3" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "rgba(255,255,255,0.85)", letterSpacing: "0.72px", textTransform: "uppercase" }}>
            For technical professionals
          </p>
          <h2
            className="mb-3"
            style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(20px, 2.5vw, 28px)", color: "#fff", lineHeight: 1.15 }}
          >
            Grow your trade business on Prophix
          </h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15, color: "rgba(255,255,255,0.85)", lineHeight: 1.55, maxWidth: 440 }}>
            Join as a verified electrician, plumber, tiler or mason and get matched with real jobs in your area. Free to join — only pay when you get paid.
          </p>
        </div>

        {/* CTA */}
        <Link
          to="/become-pro"
          className="bg-white px-8 py-3.5 rounded-xl hover:bg-gray-100 transition-colors shrink-0 no-underline"
          style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#f12236" }}
        >
          Become a pro
        </Link>
      </div>
    </div>
  );
}
