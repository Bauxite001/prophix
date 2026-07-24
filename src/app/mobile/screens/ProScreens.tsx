import { useState } from "react";
import { Bell, ChevronRight, TrendingUp, Star, MapPin, Clock, Check } from "lucide-react";
import { useMobile } from "../MobileContext";
import { StatusBar, MobileHeader, ProBottomNav, StarRating, BellButton } from "../components/MobileUI";
import { MOCK_MESSAGES, MOCK_PRO_JOBS } from "../../data/mockData";

const SAMPLE_REQUESTS = [
  { id: 1, title: "Distribution board upgrade", location: "Abuja, FCT", budget: "₦80k–₦120k", trade: "Electrician", urgent: false, postedAgo: "2h ago" },
  { id: 2, title: "Rewire 2-bedroom flat", location: "Surulere, Lagos", budget: "₦45k–₦65k", trade: "Electrician", urgent: true, postedAgo: "4h ago" },
  { id: 3, title: "Security floodlights install", location: "Port Harcourt, Rivers", budget: "₦35k–₦50k", trade: "Electrician", urgent: false, postedAgo: "1d ago" },
];

const EARNINGS_DATA = [
  { month: "Feb", amount: 185000 },
  { month: "Mar", amount: 210000 },
  { month: "Apr", amount: 167000 },
  { month: "May", amount: 245000 },
  { month: "Jun", amount: 198000 },
  { month: "Jul", amount: 142000 },
];

const maxEarning = Math.max(...EARNINGS_DATA.map(d => d.amount));

export function ProDashboardScreen() {
  const { navigate } = useMobile();

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <div style={{ background: "#0f1b2d" }}>
        <StatusBar dark />
        <div className="flex items-center justify-between px-5 pt-1 pb-5">
          <div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.55)", marginBottom: 2 }}>Dashboard</p>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#fff" }}>Chidi Okonkwo</p>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-2 h-2 rounded-full" style={{ background: "#1c8a5e" }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#1c8a5e", fontWeight: 600 }}>Available</span>
            </div>
          </div>
          <BellButton onPress={() => navigate("notifications")} />
        </div>

        {/* Quick stats */}
        <div className="flex gap-3 px-5 pb-5">
          {[
            { v: "₦198k", l: "This month" },
            { v: "3", l: "Active jobs" },
            { v: "4.9★", l: "Rating" },
          ].map(s => (
            <div key={s.l} className="flex-1 rounded-2xl p-3 text-center" style={{ background: "rgba(255,255,255,0.1)" }}>
              <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>{s.v}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "rgba(255,255,255,0.55)" }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* New requests */}
        <div className="px-5 mt-5">
          <div className="flex items-center justify-between mb-3">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>New requests</p>
            <button onClick={() => navigate("pro-jobs")} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236" }}>See all</button>
          </div>
          <div className="flex flex-col gap-3">
            {SAMPLE_REQUESTS.slice(0, 2).map(req => (
              <div key={req.id} className="p-4 rounded-2xl" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
                <div className="flex items-start justify-between mb-2">
                  <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 14.5, color: "#0f1b2d", flex: 1, marginRight: 8, lineHeight: 1.2 }}>
                    {req.title}
                  </p>
                  {req.urgent && (
                    <span className="px-2 py-0.5 rounded-full shrink-0" style={{ background: "#fee2e2", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 10, color: "#dc2626" }}>
                      Urgent
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin size={12} color="#5c6b7a" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{req.location}</span>
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{req.budget}</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 rounded-xl border text-center"
                    style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, borderColor: "#d8dee3", color: "#5c6b7a" }}>
                    Decline
                  </button>
                  <button className="flex-1 py-2.5 rounded-xl text-center"
                    style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#fff" }}>
                    Submit quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active jobs */}
        <div className="px-5 mt-5">
          <div className="flex items-center justify-between mb-3">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>Active jobs</p>
            <button onClick={() => navigate("pro-jobs")} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#f12236" }}>See all</button>
          </div>
          {MOCK_PRO_JOBS.slice(0, 2).map(job => (
            <div key={job.id} className="p-4 rounded-2xl mb-3" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <div className="flex items-center justify-between mb-1">
                <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>{job.title}</p>
                <span className="px-2 py-0.5 rounded-full" style={{ background: "#d1fae5", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 10, color: "#1c8a5e" }}>
                  Open
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <MapPin size={12} color="#5c6b7a" />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{job.location}</span>
                </div>
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{job.budget}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent reviews */}
        <div className="px-5 mt-5 mb-5">
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d", marginBottom: 12 }}>Recent reviews</p>
          {[
            { name: "Funke O.", rating: 5, comment: "Excellent work! Very professional.", date: "June 2026" },
            { name: "David A.", rating: 5, comment: "Wiring done perfectly. Highly recommend.", date: "May 2026" },
          ].map((r, i) => (
            <div key={i} className="p-4 rounded-2xl mb-3" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#f1eee6" }}>
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, color: "#0f1b2d" }}>{r.name[0]}</span>
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13.5, color: "#0f1b2d" }}>{r.name}</span>
                </div>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#9ca3af" }}>{r.date}</span>
              </div>
              <StarRating rating={r.rating} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", marginTop: 6, lineHeight: 1.5 }}>{r.comment}</p>
            </div>
          ))}
        </div>
      </div>

      <ProBottomNav messageBadge={0} />
    </div>
  );
}

export function ProJobsScreen() {
  const { navigate } = useMobile();
  const [tab, setTab] = useState<"available" | "mine">("available");

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Jobs" showBack={false}
        right={<button onClick={() => navigate("notifications")}><Bell size={22} color="#0f1b2d" /></button>}
      />

      <div className="flex border-b border-[#d8dee3] mx-4 mb-4">
        {(["available", "mine"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="flex-1 py-3 border-b-2 transition-colors capitalize"
            style={{
              fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14,
              borderBottomColor: tab === t ? "#f12236" : "transparent",
              color: tab === t ? "#f12236" : "#5c6b7a",
            }}>
            {t === "available" ? "Available" : "My jobs"}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {tab === "available" ? (
          <div className="flex flex-col gap-3">
            {SAMPLE_REQUESTS.map(req => (
              <div key={req.id} className="p-4 rounded-2xl" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
                <div className="flex items-start justify-between mb-2">
                  <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d", flex: 1, marginRight: 8, lineHeight: 1.2 }}>
                    {req.title}
                  </p>
                  {req.urgent && (
                    <span className="px-2.5 py-1 rounded-full" style={{ background: "#fee2e2", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 10.5, color: "#dc2626" }}>
                      Urgent
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin size={12} color="#5c6b7a" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{req.location}</span>
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>{req.budget}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Clock size={11} color="#9ca3af" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#9ca3af" }}>{req.postedAgo}</span>
                  </div>
                  <button className="px-4 py-2 rounded-xl"
                    style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#fff" }}>
                    Submit quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {MOCK_PRO_JOBS.map(job => (
              <div key={job.id} className="p-4 rounded-2xl" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
                <div className="flex items-center justify-between mb-2">
                  <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 14.5, color: "#0f1b2d", flex: 1, lineHeight: 1.2 }}>{job.title}</p>
                  <span className="px-2 py-0.5 rounded-full ml-2" style={{ background: "#d1fae5", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 10, color: "#1c8a5e" }}>Open</span>
                </div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", marginBottom: 10, lineHeight: 1.4 }}>{job.description}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <MapPin size={12} color="#5c6b7a" />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{job.location}</span>
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{job.budget}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ProBottomNav />
    </div>
  );
}

export function ProMessagesScreen() {
  const [active, setActive] = useState<number | null>(null);

  if (active !== null) {
    const msg = MOCK_MESSAGES[active];
    return (
      <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
        <StatusBar />
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#d8dee3]" style={{ background: "#fff" }}>
          <button onClick={() => setActive(null)}
            className="w-9 h-9 flex items-center justify-center rounded-full" style={{ background: "#f1eee6" }}>
            ←
          </button>
          <img src={msg.proImg} alt={msg.proName} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d" }}>{msg.proName}</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#1c8a5e" }}>Customer</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
          <div className="flex justify-start">
            <div className="max-w-[75%] p-3 rounded-2xl rounded-tl-sm" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", lineHeight: 1.5 }}>Hi, I need your services for a job. Are you available this week?</p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="max-w-[75%] p-3 rounded-2xl rounded-tr-sm" style={{ background: "#f12236" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#fff", lineHeight: 1.5 }}>{msg.lastMessage}</p>
            </div>
          </div>
        </div>
        <div className="px-4 py-3 border-t border-[#d8dee3]" style={{ background: "#fff", paddingBottom: 28 }}>
          <div className="flex gap-3 items-center">
            <input placeholder="Type a message…" className="flex-1 px-4 py-3 rounded-2xl outline-none"
              style={{ background: "#f1eee6", fontFamily: "Inter, sans-serif", fontSize: 14 }} />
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
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 14.5, color: "#0f1b2d" }}>{msg.proName}</p>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#9ca3af" }}>{msg.time}</span>
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>Customer</p>
              <p className="truncate mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#9ca3af" }}>
                {msg.lastMessage}
              </p>
            </div>
          </button>
        ))}
      </div>
      <ProBottomNav />
    </div>
  );
}

export function ProEarningsScreen() {
  const [period, setPeriod] = useState<"month" | "year">("month");

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Earnings" showBack={false} />

      <div className="flex-1 overflow-y-auto px-5 pb-5">
        {/* Total card */}
        <div className="p-5 rounded-2xl mb-5" style={{ background: "#0f1b2d" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.55)", marginBottom: 4 }}>Total earned — July 2026</p>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 34, color: "#fff", marginBottom: 8 }}>₦142,000</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full" style={{ background: "rgba(28,138,94,0.25)" }}>
              <TrendingUp size={12} color="#1c8a5e" />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#1c8a5e" }}>+12% vs June</span>
            </div>
          </div>
        </div>

        {/* Period toggle */}
        <div className="flex gap-2 mb-4 p-1 rounded-2xl" style={{ background: "#f1eee6" }}>
          {(["month", "year"] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className="flex-1 py-2.5 rounded-xl capitalize transition-colors"
              style={{
                fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14,
                background: period === p ? "#fff" : "transparent",
                color: period === p ? "#0f1b2d" : "#5c6b7a",
                boxShadow: period === p ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
              }}>
              {p === "month" ? "Monthly" : "Yearly"}
            </button>
          ))}
        </div>

        {/* Bar chart */}
        <div className="p-4 rounded-2xl mb-5" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d", marginBottom: 12 }}>
            {period === "month" ? "Last 6 months" : "This year"}
          </p>
          <div className="flex items-end gap-2" style={{ height: 80 }}>
            {EARNINGS_DATA.map(d => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-lg transition-all"
                  style={{
                    height: `${(d.amount / maxEarning) * 64}px`,
                    background: d.month === "Jul" ? "#f12236" : "#dce3ea",
                  }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#9ca3af" }}>{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payout history */}
        <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d", marginBottom: 12 }}>Payout history</p>
        {[
          { label: "Job – Distribution board", amount: 80000, date: "Jul 11", status: "paid" },
          { label: "Job – Rewire flat", amount: 55000, date: "Jul 8", status: "paid" },
          { label: "Job – Security lighting", amount: 42000, date: "Jun 30", status: "paid" },
          { label: "Pending – Outdoor lights", amount: 35000, date: "Jul 14", status: "pending" },
        ].map((tx, i) => (
          <div key={i} className="flex items-center gap-3 py-3.5 border-b" style={{ borderColor: "#f1eee6" }}>
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: tx.status === "paid" ? "#d1fae5" : "#fef9c3" }}>
              {tx.status === "paid" ? <Check size={18} color="#1c8a5e" /> : <Clock size={18} color="#92400e" />}
            </div>
            <div className="flex-1">
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>{tx.label}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#9ca3af" }}>{tx.date}</p>
            </div>
            <div className="text-right">
              <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>+₦{tx.amount.toLocaleString()}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: tx.status === "paid" ? "#1c8a5e" : "#92400e", fontWeight: 600 }}>
                {tx.status}
              </p>
            </div>
          </div>
        ))}
      </div>

      <ProBottomNav />
    </div>
  );
}

export function ProProfileScreen() {
  const { navigate, logout } = useMobile();

  const menuGroups = [
    {
      title: "Professional",
      items: [
        { icon: "📋", label: "My availability", action: () => {} },
        { icon: "🏅", label: "Certifications", action: () => {} },
        { icon: "⭐", label: "Reviews & ratings", action: () => {} },
        { icon: "📊", label: "Performance stats", action: () => {} },
      ],
    },
    {
      title: "Account",
      items: [
        { icon: "🔔", label: "Notifications", action: () => navigate("notifications") },
        { icon: "⚙️", label: "Settings", action: () => navigate("settings") },
        { icon: "❓", label: "Help & support", action: () => navigate("help") },
        { icon: "ℹ️", label: "About Prophix", action: () => navigate("about") },
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Profile" showBack={false} />

      <div className="flex-1 overflow-y-auto pb-4">
        {/* Profile header */}
        <div className="mx-4 mb-5 rounded-2xl overflow-hidden" style={{ border: "1px solid #d8dee3" }}>
          <div className="relative h-28" style={{ background: "#0f1b2d" }}>
            <div className="absolute -bottom-8 left-5">
              <div className="w-16 h-16 rounded-full border-4 border-white overflow-hidden">
                <div className="w-full h-full flex items-center justify-center" style={{ background: "#f12236" }}>
                  <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#fff" }}>CO</span>
                </div>
              </div>
            </div>
            <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ background: "rgba(255,255,255,0.15)" }}>
              <div className="w-2 h-2 rounded-full" style={{ background: "#1c8a5e" }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#fff" }}>Available</span>
            </div>
          </div>
          <div className="bg-white px-5 pt-12 pb-5">
            <div className="flex items-start justify-between mb-1">
              <div>
                <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f1b2d" }}>Chidi Okonkwo</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="px-2 py-0.5 rounded-full" style={{ background: "#fff3f4", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#f12236" }}>Electrician</span>
                  <span className="px-2 py-0.5 rounded-full" style={{ background: "#d1fae5", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#1c8a5e" }}>✓ Verified</span>
                </div>
              </div>
              <button className="px-3 py-1.5 rounded-xl border"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, borderColor: "#d8dee3", color: "#0f1b2d" }}>
                Edit
              </button>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <StarRating rating={4.9} size={13} />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>4.9</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>(84 reviews · 184 jobs)</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3 mx-4 mb-5">
          {[{ v: "₦142k", l: "This month" }, { v: "184", l: "Jobs done" }, { v: "8 yrs", l: "Experience" }].map(s => (
            <div key={s.l} className="flex-1 p-3 rounded-2xl text-center" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d" }}>{s.v}</p>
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
                <button key={item.label} onClick={item.action}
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

      <ProBottomNav />
    </div>
  );
}
