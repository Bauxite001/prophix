import { useState } from "react";
import { Menu, X, ChevronDown, MapPin, Search } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useApp } from "../context/AppContext";
import { NIGERIA_STATES, NIGERIA_STATE_CITIES, TRADES } from "../data/nigeriaLocations";
import imgLogo from "figma:asset/12a297a061485bfaaf5b05e36d90f75d74713f62.png";

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="no-underline" style={{ display: "flex", alignItems: "center", gap: 10, width: 123, height: 34, flexShrink: 0 }}>
      <img src={imgLogo} alt="Prophix" style={{ width: 34, height: 34, objectFit: "contain" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 19, color: dark ? "#fff" : "#0f1b2d", lineHeight: "19px" }}>
          Prophix
        </span>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 10, color: dark ? "rgba(255,255,255,0.4)" : "#5c6b7a", letterSpacing: "0.8px", textTransform: "uppercase", lineHeight: "10px" }}>
          Handyman
        </span>
      </div>
    </Link>
  );
}

export function Header() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tradeOpen, setTradeOpen] = useState(false);
  const [activeTrade, setActiveTrade] = useState("All trades");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedState, setSelectedState] = useState("Lagos");
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (activeTrade !== "All trades") params.set("trade", activeTrade);
    if (selectedState) params.set("state", selectedState);
    navigate(`/search?${params.toString()}`);
    setMobileOpen(false);
  };

  const handleTradeSelect = (trade: string) => {
    setActiveTrade(trade);
    setTradeOpen(false);
    if (trade !== "All trades") {
      navigate(`/search?trade=${encodeURIComponent(trade)}`);
    }
  };

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-[#d8dee3] shadow-sm">
      {/* Desktop nav */}
      <div className="hidden lg:flex items-center h-[76px] px-8 gap-4 max-w-[1440px] mx-auto">
        <Logo />

        {/* All trades dropdown */}
        <div className="relative">
          <button
            onClick={() => { setTradeOpen(!tradeOpen); setLocationOpen(false); setUserMenuOpen(false); }}
            className="flex items-center gap-1 px-5 py-2 rounded-lg text-[#0f1b2d] hover:bg-[#f1eee6] transition-colors cursor-pointer"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14.5 }}
          >
            {activeTrade}
            <ChevronDown size={16} className={`transition-transform ${tradeOpen ? "rotate-180" : ""}`} />
          </button>
          {tradeOpen && (
            <div className="absolute top-full left-0 mt-2 bg-white border border-[#d8dee3] rounded-xl shadow-xl py-2 min-w-[200px] z-50 max-h-72 overflow-y-auto">
              <button
                onClick={() => handleTradeSelect("All trades")}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#f1eee6] transition-colors ${activeTrade === "All trades" ? "text-[#f12236] font-semibold" : "text-[#0f1b2d]"}`}
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                All trades
              </button>
              {TRADES.map((trade) => (
                <button
                  key={trade}
                  onClick={() => handleTradeSelect(trade)}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#f1eee6] transition-colors ${activeTrade === trade ? "text-[#f12236] font-semibold" : "text-[#0f1b2d]"}`}
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {trade}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search bar */}
        <div className="flex-1 bg-[#f1eee6] rounded-full flex items-center px-6 py-2.5 min-w-0">
          <input
            type="text"
            placeholder="Search electricians, plumbers, tilers…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 bg-transparent outline-none min-w-0"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14, color: "#0f1b2d" }}
          />
          <button onClick={handleSearch} className="text-[#5c6b7a] hover:text-[#f12236] transition-colors ml-2">
            <Search size={16} />
          </button>
        </div>

        {/* Location */}
        <div className="relative">
          <button
            onClick={() => { setLocationOpen(!locationOpen); setTradeOpen(false); setUserMenuOpen(false); }}
            className="flex items-center gap-1 px-3 py-2 text-[#5c6b7a] hover:text-[#0f1b2d] transition-colors whitespace-nowrap"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13.5 }}
          >
            <MapPin size={14} />
            {selectedState}
            <ChevronDown size={14} className={`transition-transform ${locationOpen ? "rotate-180" : ""}`} />
          </button>
          {locationOpen && (
            <div className="absolute top-full right-0 mt-2 bg-white border border-[#d8dee3] rounded-xl shadow-xl py-3 px-3 min-w-[220px] z-50 max-h-72 overflow-y-auto">
              <p className="text-[11px] text-[#5c6b7a] uppercase tracking-wider mb-2 px-1" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600 }}>Select state</p>
              {NIGERIA_STATES.map((state) => (
                <button
                  key={state}
                  onClick={() => { setSelectedState(state); setLocationOpen(false); }}
                  className={`w-full text-left py-2 px-2 rounded-lg text-sm hover:bg-[#f1eee6] transition-colors ${selectedState === state ? "text-[#f12236] font-semibold" : "text-[#0f1b2d]"}`}
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {state}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-2.5 shrink-0">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => { setUserMenuOpen(!userMenuOpen); setTradeOpen(false); setLocationOpen(false); }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#f1eee6] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "#f12236" }}>
                  <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{user?.name?.charAt(0)}</span>
                </div>
                {user?.name?.split(" ")[0]}
                <ChevronDown size={14} className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
              </button>
              {userMenuOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white border border-[#d8dee3] rounded-xl shadow-xl py-2 min-w-[180px] z-50">
                  <button onClick={() => { navigate(user?.role === "pro" ? "/dashboard/pro" : "/dashboard/customer"); setUserMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#f1eee6] transition-colors" style={{ fontFamily: "Inter, sans-serif", color: "#0f1b2d" }}>
                    Dashboard
                  </button>
                  <button onClick={() => { logout(); setUserMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#f1eee6] transition-colors text-[#f12236]" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600 }}>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-[17px] py-[10px] border border-[#0f1b2d] rounded-lg text-[#0f1b2d] hover:bg-[#0f1b2d] hover:text-white transition-colors cursor-pointer"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 13.5 }}
              >
                Sign in
              </button>
              <button
                onClick={() => navigate("/post-job")}
                className="px-[17px] py-[10px] bg-[#f12236] rounded-lg text-white hover:bg-[#d91e2e] transition-colors cursor-pointer"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 13.5 }}
              >
                Post a job
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile nav */}
      <div className="lg:hidden flex items-center h-16 px-5 justify-between">
        <Logo />
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-[#0f1b2d]">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#d8dee3] bg-white px-5 py-4 flex flex-col gap-4">
          <div className="bg-[#f1eee6] rounded-full flex items-center px-4 py-3 gap-2">
            <Search size={16} className="text-[#5c6b7a]" />
            <input
              type="text"
              placeholder="Search electricians, plumbers…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="bg-transparent outline-none flex-1"
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d" }}
            />
          </div>
          <div className="flex gap-2">
            {isAuthenticated ? (
              <>
                <button onClick={() => { navigate(user?.role === "pro" ? "/dashboard/pro" : "/dashboard/customer"); setMobileOpen(false); }}
                  className="flex-1 py-3 border border-[#0f1b2d] rounded-lg text-center"
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>
                  Dashboard
                </button>
                <button onClick={() => { logout(); setMobileOpen(false); }}
                  className="flex-1 py-3 bg-[#f12236] rounded-lg text-white text-center"
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 13.5 }}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <button onClick={() => { navigate("/login"); setMobileOpen(false); }}
                  className="flex-1 py-3 border border-[#0f1b2d] rounded-lg text-center"
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>
                  Sign in
                </button>
                <button onClick={() => { navigate("/post-job"); setMobileOpen(false); }}
                  className="flex-1 py-3 bg-[#f12236] rounded-lg text-white text-center"
                  style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 13.5 }}>
                  Post a job
                </button>
              </>
            )}
          </div>
          <nav className="flex flex-col gap-1 border-t border-[#d8dee3] pt-4">
            {[
              { label: "Browse trades", to: "/trades" },
              { label: "How it works", to: "/how-it-works" },
              { label: "About us", to: "/about" },
              { label: "Become a professional", to: "/become-pro" },
              { label: "FAQ", to: "/faq" },
            ].map(({ label, to }) => (
              <Link key={to} to={to} onClick={() => setMobileOpen(false)}
                className="py-2 text-[#0f1b2d] hover:text-[#f12236] transition-colors no-underline"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14 }}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Overlay to close dropdowns */}
      {(tradeOpen || locationOpen || userMenuOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => { setTradeOpen(false); setLocationOpen(false); setUserMenuOpen(false); }} />
      )}
    </header>
  );
}
