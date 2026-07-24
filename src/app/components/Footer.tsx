import { Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";
import imgLogo from "figma:asset/12a297a061485bfaaf5b05e36d90f75d74713f62.png";

const footerLinks = {
  Trades: [
    { label: "Electrical", to: "/search?trade=Electrical" },
    { label: "Plumbing", to: "/search?trade=Plumbing" },
    { label: "Tiling", to: "/search?trade=Tiling" },
    { label: "Masonry", to: "/search?trade=Masonry" },
    { label: "Construction", to: "/search?trade=Construction" },
    { label: "View all trades", to: "/trades" },
  ],
  Company: [
    { label: "About Prophix", to: "/about" },
    { label: "How it works", to: "/how-it-works" },
    { label: "Careers", to: "/about" },
    { label: "Blog", to: "/faq" },
  ],
  "For pros": [
    { label: "Become a pro", to: "/become-pro" },
    { label: "Pro resources", to: "/how-it-works" },
    { label: "Pro dashboard", to: "/dashboard/pro" },
  ],
  Support: [
    { label: "Help centre", to: "/faq" },
    { label: "Contact us", to: "/contact" },
    { label: "Dispute resolution", to: "/faq" },
    { label: "Mobile app preview", to: "/mobile" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0f1b2d] pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-24">
        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-[rgba(255,255,255,0.1)]">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            {/* Logo - 123x34 */}
            <Link to="/" className="no-underline" style={{ display: "flex", alignItems: "center", gap: 10, width: 123, height: 34, marginBottom: 16 }}>
              <img src={imgLogo} alt="Prophix" style={{ width: 34, height: 34, objectFit: "contain" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 19, color: "#fff", lineHeight: "19px" }}>Prophix</span>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.8px", textTransform: "uppercase", lineHeight: "10px" }}>Handyman</span>
              </div>
            </Link>

            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.55, maxWidth: 280, marginBottom: 16 }}>
              Nigeria's marketplace for verified electricians, plumbers, tilers and masons — technical trades only, serving all 36 states.
            </p>

            {/* Socials */}
            <div className="flex gap-2.5">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="flex items-center justify-center rounded-full transition-colors hover:bg-[rgba(255,255,255,0.15)]"
                  style={{ width: 34, height: 34, background: "rgba(255,255,255,0.08)" }}
                >
                  <Icon size={16} color="rgba(255,255,255,0.65)" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h5
                className="mb-4"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#fff", letterSpacing: "0.52px", textTransform: "uppercase" }}
              >
                {heading}
              </h5>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="hover:text-white transition-colors no-underline"
                      style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 13.5, color: "rgba(255,255,255,0.65)" }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12.5, color: "rgba(255,255,255,0.65)" }}>
            © 2026 Prophix Handyman. All rights reserved.
          </span>
          <div className="flex gap-4">
            {[
              { label: "Terms", to: "/terms" },
              { label: "Privacy", to: "/privacy" },
              { label: "Contact", to: "/contact" },
            ].map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="hover:text-white transition-colors no-underline"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 12.5, color: "rgba(255,255,255,0.65)" }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
