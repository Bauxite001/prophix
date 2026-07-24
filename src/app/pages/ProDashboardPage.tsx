import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  LayoutDashboard, Briefcase, MessageCircle, Bell, Calendar, CreditCard, Star, Settings, User, LogOut,
  Menu, X, TrendingUp, CheckCircle, Clock, AlertCircle, Plus, DollarSign
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { MOCK_PRO_JOBS, MOCK_MESSAGES } from "../data/mockData";
import imgLogo from "figma:asset/12a297a061485bfaaf5b05e36d90f75d74713f62.png";

type Section = "overview" | "available-jobs" | "my-jobs" | "quotes" | "calendar" | "messages" | "earnings" | "verification" | "reviews" | "profile" | "settings";

const navItems: { id: Section; label: string; Icon: typeof LayoutDashboard; badge?: number }[] = [
  { id: "overview", label: "Overview", Icon: LayoutDashboard },
  { id: "available-jobs", label: "Available Jobs", Icon: Briefcase, badge: 3 },
  { id: "my-jobs", label: "My Jobs", Icon: CheckCircle },
  { id: "quotes", label: "Quotes", Icon: DollarSign, badge: 1 },
  { id: "calendar", label: "Calendar", Icon: Calendar },
  { id: "messages", label: "Messages", Icon: MessageCircle, badge: 2 },
  { id: "earnings", label: "Earnings", Icon: TrendingUp },
  { id: "verification", label: "Verification", Icon: AlertCircle },
  { id: "reviews", label: "Reviews", Icon: Star },
  { id: "profile", label: "Profile", Icon: User },
  { id: "settings", label: "Settings", Icon: Settings },
];

function Sidebar({ active, setActive, onClose }: { active: Section; setActive: (s: Section) => void; onClose?: () => void }) {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-5 border-b border-[#d8dee3]">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <img src={imgLogo} alt="Prophix" style={{ width: 28, height: 28, objectFit: "contain" }} />
          <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 16, color: "#0f1b2d" }}>Prophix</span>
        </Link>
        {onClose && <button onClick={onClose} className="text-[#5c6b7a] lg:hidden"><X size={20} /></button>}
      </div>

      <div className="p-4 border-b border-[#d8dee3]">
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#f1eee6" }}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "#0f1b2d" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#fff" }}>
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }} className="truncate">{user?.name}</p>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1c8a5e]" />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#1c8a5e" }}>Verified Pro</p>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 overflow-y-auto">
        {navItems.map(({ id, label, Icon, badge }) => (
          <button key={id} onClick={() => { setActive(id); onClose?.(); }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl mb-0.5 transition-colors"
            style={{ background: active === id ? "#f1eee6" : "transparent", color: active === id ? "#0f1b2d" : "#5c6b7a" }}>
            <div className="flex items-center gap-3">
              <Icon size={17} color={active === id ? "#0f1b2d" : "#5c6b7a"} />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: active === id ? 600 : 400, fontSize: 14 }}>{label}</span>
            </div>
            {badge && (
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#f12236", color: "#fff", fontSize: 10 }}>{badge}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-[#d8dee3]">
        <button onClick={() => { logout(); navigate("/"); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#5c6b7a] hover:text-[#f12236] hover:bg-[#fff9f9] transition-colors">
          <LogOut size={17} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14 }}>Sign out</span>
        </button>
      </div>
    </div>
  );
}

function Overview({ setSection }: { setSection: (s: Section) => void }) {
  return (
    <div>
      <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>Professional Dashboard</h1>
      <p className="mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Here's your activity summary</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Available jobs", val: "3", sub: "In your area", color: "#dbeafe", textColor: "#1d4ed8" },
          { label: "Active jobs", val: "2", sub: "In progress", color: "#fef9c3", textColor: "#854d0e" },
          { label: "Completed", val: "47", sub: "This month", color: "#d1fae5", textColor: "#065f46" },
          { label: "Earnings (Jul)", val: "₦184k", sub: "This month", color: "#f1eee6", textColor: "#0f1b2d" },
        ].map(({ label, val, sub, textColor }) => (
          <div key={label} className="bg-white rounded-2xl border border-[#d8dee3] p-5">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 24, color: textColor, lineHeight: 1.1 }}>{val}</p>
            <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>{label}</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{sub}</p>
          </div>
        ))}
      </div>

      {/* Verification status */}
      <div className="bg-white rounded-2xl border border-[#d8dee3] p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d" }}>Verification status</h3>
          <button onClick={() => setSection("verification")} className="text-[#f12236] text-sm font-semibold hover:underline" style={{ fontFamily: "Inter, sans-serif" }}>Manage</button>
        </div>
        <div className="flex flex-col gap-2.5">
          {[
            { label: "Identity verified", done: true },
            { label: "Phone number verified", done: true },
            { label: "Trade certification uploaded", done: true },
            { label: "Background check", done: false },
          ].map(({ label, done }) => (
            <div key={label} className="flex items-center gap-2.5">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-[#d1fae5]" : "bg-[#f1eee6]"}`}>
                {done ? <CheckCircle size={13} color="#1c8a5e" /> : <Clock size={13} color="#5c6b7a" />}
              </div>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: done ? "#0f1b2d" : "#5c6b7a" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Available jobs preview */}
      <div className="bg-white rounded-2xl border border-[#d8dee3] p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d" }}>Available jobs near you</h3>
          <button onClick={() => setSection("available-jobs")} className="text-[#f12236] text-sm font-semibold hover:underline" style={{ fontFamily: "Inter, sans-serif" }}>View all</button>
        </div>
        {MOCK_PRO_JOBS.slice(0, 2).map((job) => (
          <div key={job.id} className="flex items-start gap-4 pb-4 mb-4 border-b border-[#f1eee6] last:border-0 last:mb-0 last:pb-0">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#f1eee6" }}>
              <Briefcase size={17} color="#0f1b2d" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>{job.title}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{job.location} · {job.budget}</p>
                </div>
                {job.urgent && <span className="px-2 py-0.5 rounded-full text-xs shrink-0" style={{ background: "#fee2e2", color: "#dc2626", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>Urgent</span>}
              </div>
              <button className="mt-2 px-4 py-1.5 rounded-lg text-white text-sm transition-colors hover:bg-[#d91e2e]"
                style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12.5 }}>
                Submit quote
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AvailableJobs() {
  const [submitted, setSubmitted] = useState<number[]>([]);

  return (
    <div>
      <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>Available Jobs</h1>
      <p className="mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Jobs posted by customers in your trade and area</p>
      <div className="flex flex-col gap-4">
        {MOCK_PRO_JOBS.map((job) => (
          <div key={job.id} className="bg-white rounded-2xl border border-[#d8dee3] p-5">
            <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
              <div>
                <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>{job.title}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>{job.trade} · {job.location}</p>
              </div>
              <div className="flex items-center gap-2">
                {job.urgent && <span className="px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: "#fee2e2", color: "#dc2626", fontFamily: "Inter, sans-serif" }}>Urgent</span>}
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>{job.budget}</span>
              </div>
            </div>
            <p className="mb-4" style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.55 }}>{job.description}</p>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{job.quotes} quotes submitted</span>
              {submitted.includes(job.id) ? (
                <span className="flex items-center gap-1.5 px-4 py-2 rounded-xl" style={{ background: "#d1fae5", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#1c8a5e" }}>
                  <CheckCircle size={15} /> Quote sent
                </span>
              ) : (
                <button onClick={() => setSubmitted([...submitted, job.id])}
                  className="px-5 py-2 rounded-xl text-white transition-colors hover:bg-[#d91e2e]"
                  style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5 }}>
                  Submit quote
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MessagesList() {
  const [active, setActive] = useState(0);
  const msg = MOCK_MESSAGES[active];

  return (
    <div>
      <h1 className="mb-6" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>Messages</h1>
      <div className="bg-white rounded-2xl border border-[#d8dee3] overflow-hidden" style={{ height: 520 }}>
        <div className="flex h-full">
          <div className="w-72 shrink-0 border-r border-[#d8dee3] overflow-y-auto">
            {MOCK_MESSAGES.map((m, i) => (
              <button key={m.id} onClick={() => setActive(i)}
                className="w-full flex items-start gap-3 p-4 border-b border-[#f1eee6] text-left transition-colors"
                style={{ background: active === i ? "#f9f8f5" : "#fff" }}>
                <div className="relative shrink-0">
                  <img src={m.proImg} alt={m.proName} className="w-10 h-10 rounded-full object-cover" />
                  {m.unread > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#f12236] flex items-center justify-center text-white" style={{ fontSize: 9, fontWeight: 700 }}>{m.unread}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>{m.proName}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#5c6b7a" }}>{m.time}</p>
                  </div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }} className="truncate">{m.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-3 p-4 border-b border-[#d8dee3]">
              <img src={msg.proImg} alt={msg.proName} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d" }}>{msg.proName}</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#1c8a5e" }}>● Online</p>
              </div>
            </div>
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
              <div className="flex justify-start">
                <div className="max-w-xs px-4 py-2.5 rounded-2xl rounded-tl-sm" style={{ background: "#f1eee6" }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#0f1b2d" }}>{msg.lastMessage}</p>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-[#d8dee3] flex gap-3">
              <input placeholder="Type a message…" className="flex-1 px-4 py-2.5 rounded-full border outline-none focus:border-[#f12236] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontSize: 14, borderColor: "#d8dee3" }} />
              <button className="px-4 py-2.5 rounded-full text-white transition-colors hover:bg-[#d91e2e]"
                style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5 }}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Earnings() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const values = [85000, 112000, 94000, 138000, 121000, 165000, 184000];
  const max = Math.max(...values);

  return (
    <div>
      <h1 className="mb-6" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>Earnings</h1>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "This month", val: "₦184,000", change: "+12%" },
          { label: "Total earnings", val: "₦899,000", change: "+34%" },
          { label: "Jobs completed", val: "47", change: "+8%" },
        ].map(({ label, val, change }) => (
          <div key={label} className="bg-white rounded-2xl border border-[#d8dee3] p-5">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 22, color: "#0f1b2d" }}>{val}</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{label}</p>
            <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#1c8a5e" }}>{change} vs last month</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-[#d8dee3] p-6">
        <h3 className="mb-5" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>Monthly earnings (2026)</h3>
        <div className="flex items-end gap-3 h-40">
          {months.map((m, i) => (
            <div key={m} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full rounded-t-lg transition-all" style={{ height: `${(values[i] / max) * 100}%`, background: i === months.length - 1 ? "#f12236" : "#f1eee6" }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#5c6b7a" }}>{m}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GenericSection({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h1 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>{title}</h1>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a" }}>{desc}</p>
    </div>
  );
}

export function ProDashboardPage() {
  const { user, isAuthenticated } = useApp();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section>("overview");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!isAuthenticated || user?.role !== "pro") {
    navigate("/login");
    return null;
  }

  return (
    <div className="flex min-h-screen" style={{ background: "#f4f6f9" }}>
      <aside className="hidden lg:flex flex-col w-60 shrink-0 bg-white border-r border-[#d8dee3]">
        <Sidebar active={section} setActive={setSection} />
      </aside>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" onClick={() => setMobileSidebarOpen(false)}>
          <div className="w-64 bg-white h-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <Sidebar active={section} setActive={setSection} onClose={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <div className="bg-white border-b border-[#d8dee3] px-5 py-4 flex items-center justify-between lg:px-8">
          <button onClick={() => setMobileSidebarOpen(true)} className="lg:hidden text-[#0f1b2d] mr-3">
            <Menu size={22} />
          </button>
          <h2 className="capitalize" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#0f1b2d" }}>
            {navItems.find((n) => n.id === section)?.label}
          </h2>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-full hover:bg-[#f1eee6] transition-colors">
              <Bell size={19} className="text-[#5c6b7a]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#f12236]" />
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#0f1b2d" }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#fff" }}>{user?.name?.charAt(0)}</span>
            </div>
          </div>
        </div>

        <main className="flex-1 p-5 lg:p-8 overflow-y-auto">
          {section === "overview" && <Overview setSection={setSection} />}
          {section === "available-jobs" && <AvailableJobs />}
          {section === "messages" && <MessagesList />}
          {section === "earnings" && <Earnings />}
          {section === "my-jobs" && <GenericSection title="My Jobs" desc="Track all your active and completed jobs." />}
          {section === "quotes" && <GenericSection title="Quotes" desc="Manage quotes you've submitted to customers." />}
          {section === "calendar" && <GenericSection title="Calendar" desc="View your job schedule and manage availability." />}
          {section === "verification" && <GenericSection title="Verification" desc="Complete your professional verification to unlock more features." />}
          {section === "reviews" && <GenericSection title="Reviews" desc="See what customers are saying about your work." />}
          {section === "profile" && <GenericSection title="Profile" desc="Update your professional profile, skills, and portfolio." />}
          {section === "settings" && <GenericSection title="Settings" desc="Manage notifications, availability, and account settings." />}
        </main>
      </div>
    </div>
  );
}
