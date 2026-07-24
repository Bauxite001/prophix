import { useState } from "react";
import { Search, MapPin, Bell, ChevronRight, Briefcase, Clock, CheckCircle, X, Filter, Star as StarIcon, Heart } from "lucide-react";
import { useMobile } from "../MobileContext";
import { StatusBar, MobileHeader, CustomerBottomNav, StarRating, BellButton } from "../components/MobileUI";
import { MOCK_PROS, MOCK_MESSAGES, MOCK_CUSTOMER_JOBS } from "../../data/mockData";
import { TRADES } from "../../data/nigeriaLocations";
import imgHero from "../../../imports/image.png";

const TRADE_EMOJIS: Record<string, string> = {
  Electrician: "⚡", Plumber: "🔧", Tiler: "🪟", Mason: "🧱", Carpenter: "🪚",
  Welder: "🔩", Roofer: "🏠", "Solar Installer": "☀️", Painter: "🖌️",
  "HVAC Technician": "❄️", "Construction Worker": "👷", "Building Maintenance": "🔨",
};

function TradeChip({ trade, onPress }: { trade: string; onPress: () => void }) {
  const emoji = TRADE_EMOJIS[trade] || "🔧";
  return (
    <button onClick={onPress}
      className="flex flex-col items-center gap-1.5 p-3 rounded-2xl shrink-0"
      style={{ background: "#fff", border: "1px solid #d8dee3", minWidth: 72 }}>
      <span style={{ fontSize: 22 }}>{emoji}</span>
      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#0f1b2d", textAlign: "center", lineHeight: 1.2 }}>{trade}</span>
    </button>
  );
}

function MiniProCard({ pro, onPress }: { pro: typeof MOCK_PROS[0]; onPress: () => void }) {
  return (
    <button onClick={onPress}
      className="flex flex-col rounded-2xl overflow-hidden shrink-0 border"
      style={{ width: 160, background: "#fff", borderColor: "#d8dee3" }}>
      <div className="relative" style={{ height: 120 }}>
        <img src={pro.img} alt={pro.name} className="w-full h-full object-cover" />
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full" style={{ background: "#fff" }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 10, color: "#1c8a5e" }}>✓ Verified</span>
        </div>
      </div>
      <div className="p-3">
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 10.5, color: "#f12236", textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 2 }}>
          {pro.trade}
        </p>
        <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 13.5, color: "#0f1b2d", marginBottom: 3, lineHeight: 1.2 }}>
          {pro.name}
        </p>
        <div className="flex items-center gap-1 mb-1">
          <StarRating rating={pro.rating} size={10} />
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#0f1b2d" }}>{pro.rating}</span>
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#5c6b7a" }}>₦{pro.hourlyRate.toLocaleString()}/hr</p>
      </div>
    </button>
  );
}

export function CustomerHomeScreen() {
  const { navigate } = useMobile();

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <div style={{ background: "#0f1b2d" }}>
        <StatusBar dark />
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-1 pb-4">
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.6)", marginBottom: 2 }}>Good morning 👋</p>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#fff" }}>Chukwuemeka</p>
          </div>
          <BellButton onPress={() => navigate("notifications")} />
        </div>

        {/* Search bar */}
        <button onClick={() => navigate("customer-search")}
          className="mx-5 mb-5 flex items-center gap-3 px-4 py-3.5 rounded-2xl"
          style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.15)" }}>
          <Search size={18} color="rgba(255,255,255,0.6)" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "rgba(255,255,255,0.5)" }}>
            Find an electrician, plumber…
          </span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Hero banner */}
        <div className="relative mx-4 mt-4 rounded-2xl overflow-hidden" style={{ height: 160 }}>
          <img src={imgHero} alt="Prophix professional" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(15,27,45,0.85) 0%, rgba(15,27,45,0.3) 60%, transparent 100%)" }} />
          <div className="absolute left-5 top-1/2 -translate-y-1/2">
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 10, color: "#f12236", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 4 }}>
              FEATURED
            </p>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", lineHeight: 1.25, marginBottom: 8, maxWidth: 160 }}>
              Technical repairs done right.
            </p>
            <button onClick={() => navigate("customer-search")}
              className="px-4 py-2 rounded-xl"
              style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#fff" }}>
              Find a pro
            </button>
          </div>
        </div>

        {/* Browse by trade */}
        <div className="mt-5 px-5">
          <div className="flex items-center justify-between mb-3">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>Browse by trade</p>
            <button onClick={() => navigate("customer-search")} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236" }}>See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">
            {TRADES.slice(0, 8).map(trade => (
              <TradeChip key={trade} trade={trade} onPress={() => navigate("customer-search")} />
            ))}
          </div>
        </div>

        {/* Top rated pros */}
        <div className="mt-6 px-5">
          <div className="flex items-center justify-between mb-3">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>Top-rated pros</p>
            <button onClick={() => navigate("customer-search")} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236" }}>See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">
            {MOCK_PROS.slice(0, 4).map(pro => (
              <MiniProCard key={pro.id} pro={pro} onPress={() => navigate("pro-detail", { proId: pro.id })} />
            ))}
          </div>
        </div>

        {/* Post a job CTA */}
        <div className="mx-5 mt-6 mb-4 p-5 rounded-2xl" style={{ background: "#0f1b2d" }}>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 10.5, color: "#f12236", letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 4 }}>
            Get quotes fast
          </p>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#fff", marginBottom: 4, lineHeight: 1.25 }}>
            Describe your job, receive offers
          </p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.55)", marginBottom: 14, lineHeight: 1.5 }}>
            Post your job once — verified pros in your area send you competitive quotes.
          </p>
          <button onClick={() => navigate("post-job")}
            className="px-5 py-3 rounded-xl"
            style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14, color: "#fff" }}>
            Post a job →
          </button>
        </div>

        {/* Stats strip */}
        <div className="mx-5 mb-6 grid grid-cols-3 gap-3">
          {[
            { v: "12,400+", l: "Verified pros" },
            { v: "38,000+", l: "Jobs done" },
            { v: "22 min", l: "Avg response" },
          ].map(s => (
            <div key={s.l} className="p-3 rounded-2xl text-center" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d" }}>{s.v}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10.5, color: "#5c6b7a", lineHeight: 1.3 }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      <CustomerBottomNav messageBadge={2} />
    </div>
  );
}

export function CustomerSearchScreen() {
  const { navigate } = useMobile();
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState("");
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const results = MOCK_PROS.filter(p =>
    !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.trade.toLowerCase().includes(query.toLowerCase())
  ).filter(p => !selectedTrade || p.trade === selectedTrade);

  const toggleSave = (id: number) => setSavedIds(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      {/* Search header */}
      <div className="px-4 pt-2 pb-3" style={{ background: "#fff", borderBottom: "1px solid #e5e7eb" }}>
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2.5 px-4 py-3 rounded-2xl" style={{ background: "#f1eee6" }}>
            <Search size={16} color="#5c6b7a" />
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Electrician, plumber, tiler…"
              className="bg-transparent outline-none flex-1"
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d" }}
            />
            {query && <button onClick={() => setQuery("")}><X size={14} color="#9ca3af" /></button>}
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className="w-11 h-11 flex items-center justify-center rounded-2xl"
            style={{ background: showFilters ? "#f12236" : "#f1eee6" }}>
            <Filter size={18} color={showFilters ? "#fff" : "#5c6b7a"} />
          </button>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          <button onClick={() => setSelectedTrade("")}
            className="px-3 py-1.5 rounded-full shrink-0 text-sm"
            style={{
              fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12,
              background: !selectedTrade ? "#0f1b2d" : "#f1eee6",
              color: !selectedTrade ? "#fff" : "#5c6b7a",
            }}>All trades</button>
          {TRADES.slice(0, 5).map(t => (
            <button key={t} onClick={() => setSelectedTrade(selectedTrade === t ? "" : t)}
              className="px-3 py-1.5 rounded-full shrink-0"
              style={{
                fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12,
                background: selectedTrade === t ? "#f12236" : "#f1eee6",
                color: selectedTrade === t ? "#fff" : "#5c6b7a",
              }}>{t}</button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d", marginBottom: 12 }}>
          {results.length} professional{results.length !== 1 ? "s" : ""} found
        </p>

        <div className="flex flex-col gap-3">
          {results.map(pro => (
            <button key={pro.id} onClick={() => navigate("pro-detail", { proId: pro.id })}
              className="flex gap-3 p-3 rounded-2xl text-left"
              style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <div className="relative shrink-0" style={{ width: 72, height: 80 }}>
                <img src={pro.img} alt={pro.name} className="w-full h-full object-cover rounded-xl" />
                {pro.verified && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#1c8a5e" }}>
                    <span style={{ fontSize: 10, color: "#fff" }}>✓</span>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#f12236", textTransform: "uppercase", letterSpacing: "0.4px" }}>{pro.trade}</p>
                    <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d", lineHeight: 1.2, marginBottom: 3 }}>{pro.name}</p>
                  </div>
                  <button onClick={e => { e.stopPropagation(); toggleSave(pro.id); }} className="p-1">
                    <Heart size={18} color={savedIds.includes(pro.id) ? "#f12236" : "#d8dee3"} fill={savedIds.includes(pro.id) ? "#f12236" : "none"} />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  <StarRating rating={pro.rating} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{pro.rating}</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>({pro.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <MapPin size={11} color="#5c6b7a" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#5c6b7a" }}>{pro.location}</span>
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d" }}>
                    ₦{pro.hourlyRate.toLocaleString()}<span style={{ fontWeight: 400, color: "#5c6b7a" }}>/hr</span>
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <CustomerBottomNav messageBadge={2} />
    </div>
  );
}

const JOB_STATUS_COLOR: Record<string, { bg: string; text: string; label: string }> = {
  open: { bg: "#dbeafe", text: "#1d4ed8", label: "Open" },
  "in-progress": { bg: "#d1fae5", text: "#1c8a5e", label: "In Progress" },
  completed: { bg: "#f1eee6", text: "#5c6b7a", label: "Completed" },
  cancelled: { bg: "#fee2e2", text: "#dc2626", label: "Cancelled" },
};

export function CustomerJobsScreen() {
  const { navigate } = useMobile();
  const [tab, setTab] = useState<"active" | "past">("active");

  const active = MOCK_CUSTOMER_JOBS.filter(j => j.status === "open" || j.status === "in-progress");
  const past = MOCK_CUSTOMER_JOBS.filter(j => j.status === "completed" || j.status === "cancelled");
  const shown = tab === "active" ? active : past;

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="My Jobs" showBack={false}
        right={
          <button onClick={() => navigate("notifications")}>
            <Bell size={22} color="#0f1b2d" />
          </button>
        }
      />

      {/* Tabs */}
      <div className="flex border-b border-[#d8dee3] mx-4 mb-4">
        {(["active", "past"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="flex-1 py-3 capitalize border-b-2 transition-colors"
            style={{
              fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14,
              borderBottomColor: tab === t ? "#f12236" : "transparent",
              color: tab === t ? "#f12236" : "#5c6b7a",
            }}>
            {t === "active" ? `Active (${active.length})` : `Past (${past.length})`}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {shown.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <span style={{ fontSize: 48, marginBottom: 12 }}>📋</span>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f1b2d", marginBottom: 6 }}>No {tab} jobs</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a", marginBottom: 20 }}>
              {tab === "active" ? "Post a job to get started." : "Completed jobs will appear here."}
            </p>
            {tab === "active" && (
              <button onClick={() => navigate("post-job")}
                className="px-6 py-3 rounded-xl"
                style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, color: "#fff" }}>
                Post a job
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {shown.map(job => {
              const status = JOB_STATUS_COLOR[job.status];
              return (
                <div key={job.id} className="p-4 rounded-2xl" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
                  <div className="flex items-start justify-between mb-2">
                    <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d", flex: 1, marginRight: 8, lineHeight: 1.2 }}>
                      {job.title}
                    </p>
                    <span className="px-2.5 py-1 rounded-full shrink-0" style={{ background: status.bg, fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 11, color: status.text }}>
                      {status.label}
                    </span>
                  </div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", marginBottom: 10, lineHeight: 1.4 }}>
                    {job.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <MapPin size={12} color="#5c6b7a" />
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{job.location}</span>
                      </div>
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{job.budget}</span>
                    </div>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#5c6b7a" }}>{job.quotes} quotes</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* FAB */}
      <button onClick={() => navigate("post-job")}
        className="absolute bottom-24 right-5 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{ background: "#f12236" }}>
        <span style={{ fontSize: 24, color: "#fff", lineHeight: 1 }}>+</span>
      </button>

      <CustomerBottomNav messageBadge={2} />
    </div>
  );
}

export function CustomerMessagesScreen() {
  const { navigate } = useMobile();
  const [active, setActive] = useState<number | null>(null);

  if (active !== null) {
    const msg = MOCK_MESSAGES[active];
    return (
      <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
        <StatusBar />
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#d8dee3]" style={{ background: "#fff" }}>
          <button onClick={() => setActive(null)}
            className="w-9 h-9 flex items-center justify-center rounded-full"
            style={{ background: "#f1eee6" }}>
            ←
          </button>
          <img src={msg.proImg} alt={msg.proName} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d" }}>{msg.proName}</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#1c8a5e" }}>● Online</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
          <div className="flex justify-end">
            <div className="max-w-[75%] p-3 rounded-2xl rounded-tr-sm" style={{ background: "#f12236" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#fff", lineHeight: 1.5 }}>Hi, I need your services for a job. Are you available this week?</p>
            </div>
          </div>
          <div className="flex justify-start">
            <div className="max-w-[75%] p-3 rounded-2xl rounded-tl-sm" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", lineHeight: 1.5 }}>{msg.lastMessage}</p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="max-w-[75%] p-3 rounded-2xl rounded-tr-sm" style={{ background: "#f12236" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#fff", lineHeight: 1.5 }}>That works for me. What time?</p>
            </div>
          </div>
        </div>
        <div className="px-4 py-3 border-t border-[#d8dee3]" style={{ background: "#fff", paddingBottom: 28 }}>
          <div className="flex gap-3 items-center">
            <input placeholder="Type a message…" className="flex-1 px-4 py-3 rounded-2xl outline-none"
              style={{ background: "#f1eee6", fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d" }} />
            <button className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "#f12236" }}>
              <span style={{ color: "#fff", fontSize: 18 }}>↑</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Messages" showBack={false} />

      <div className="flex-1 overflow-y-auto">
        {MOCK_MESSAGES.map((msg, i) => (
          <button key={msg.id} onClick={() => setActive(i)}
            className="w-full flex items-center gap-3 px-4 py-4 border-b text-left"
            style={{ background: "#fff", borderColor: "#f1eee6" }}>
            <div className="relative shrink-0">
              <img src={msg.proImg} alt={msg.proName} className="w-12 h-12 rounded-full object-cover" />
              {msg.unread > 0 && (
                <div className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#f12236" }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#fff" }}>{msg.unread}</span>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 14.5, color: "#0f1b2d" }}>{msg.proName}</p>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#9ca3af" }}>{msg.time}</span>
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{msg.proTrade}</p>
              <p className="truncate mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: msg.unread > 0 ? "#0f1b2d" : "#9ca3af", fontWeight: msg.unread > 0 ? 600 : 400 }}>
                {msg.lastMessage}
              </p>
            </div>
          </button>
        ))}
      </div>

      <CustomerBottomNav messageBadge={2} />
    </div>
  );
}

export function CustomerProfileScreen() {
  const { navigate, logout } = useMobile();

  const menuGroups = [
    {
      title: "Activity",
      items: [
        { icon: "📋", label: "My jobs", screen: "customer-jobs" as const },
        { icon: "❤️", label: "Saved professionals", screen: "saved-pros" as const },
        { icon: "💳", label: "Payments & invoices", screen: "payment" as const },
        { icon: "⭐", label: "My reviews", screen: "customer-jobs" as const },
      ],
    },
    {
      title: "Account",
      items: [
        { icon: "🔔", label: "Notifications", screen: "notifications" as const },
        { icon: "⚙️", label: "Settings", screen: "settings" as const },
        { icon: "❓", label: "Help & support", screen: "help" as const },
        { icon: "ℹ️", label: "About Prophix", screen: "about" as const },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Profile" showBack={false} />

      <div className="flex-1 overflow-y-auto pb-4">
        {/* Profile card */}
        <div className="mx-4 mb-5 p-5 rounded-2xl flex items-center gap-4" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#f12236" }}>
            <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#fff" }}>CO</span>
          </div>
          <div className="flex-1">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f1b2d" }}>Chukwuemeka O.</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>demo.customer@prophix.ng</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#1c8a5e" }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#1c8a5e", fontWeight: 600 }}>Verified account</span>
            </div>
          </div>
          <button className="px-3 py-1.5 rounded-xl border"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, borderColor: "#d8dee3", color: "#0f1b2d" }}>
            Edit
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-3 mx-4 mb-5">
          {[{ v: "3", l: "Active jobs" }, { v: "12", l: "Total jobs" }, { v: "4.8★", l: "Your rating" }].map(s => (
            <div key={s.l} className="flex-1 p-3 rounded-2xl text-center" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f1b2d" }}>{s.v}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#5c6b7a" }}>{s.l}</p>
            </div>
          ))}
        </div>

        {menuGroups.map(group => (
          <div key={group.title} className="mb-4">
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 11, color: "#5c6b7a", textTransform: "uppercase", letterSpacing: "0.5px", paddingLeft: 16, marginBottom: 8 }}>
              {group.title}
            </p>
            <div className="mx-4 rounded-2xl overflow-hidden" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              {group.items.map((item, i) => (
                <button key={item.label} onClick={() => navigate(item.screen)}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
                  style={{ borderBottom: i < group.items.length - 1 ? "1px solid #f1eee6" : "none" }}>
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14.5, color: "#0f1b2d", flex: 1 }}>{item.label}</span>
                  <ChevronRight size={16} color="#9ca3af" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="mx-4 mb-2">
          <button onClick={logout}
            className="w-full py-4 rounded-2xl border"
            style={{ borderColor: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, color: "#f12236" }}>
            Log out
          </button>
        </div>

        <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#9ca3af", textAlign: "center", marginTop: 12 }}>
          Prophix v1.0.0 · Made in Nigeria 🇳🇬
        </p>
      </div>

      <CustomerBottomNav messageBadge={2} />
    </div>
  );
}
