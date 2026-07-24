import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  LayoutDashboard, Briefcase, MessageCircle, Bell, Heart, CreditCard, FileText, Star, Settings, User, LogOut,
  ChevronRight, Plus, Menu, X, Check, Clock, AlertCircle, TrendingUp
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { MOCK_CUSTOMER_JOBS, MOCK_MESSAGES, MOCK_PROS } from "../data/mockData";
import imgLogo from "figma:asset/12a297a061485bfaaf5b05e36d90f75d74713f62.png";

type Section = "overview" | "jobs" | "messages" | "notifications" | "saved" | "payments" | "reviews" | "profile" | "settings";

const navItems: { id: Section; label: string; Icon: typeof LayoutDashboard; badge?: number }[] = [
  { id: "overview", label: "Overview", Icon: LayoutDashboard },
  { id: "jobs", label: "My Jobs", Icon: Briefcase, badge: 2 },
  { id: "messages", label: "Messages", Icon: MessageCircle, badge: 2 },
  { id: "notifications", label: "Notifications", Icon: Bell, badge: 3 },
  { id: "saved", label: "Saved Pros", Icon: Heart },
  { id: "payments", label: "Payments", Icon: CreditCard },
  { id: "reviews", label: "Reviews", Icon: Star },
  { id: "profile", label: "Profile", Icon: User },
  { id: "settings", label: "Settings", Icon: Settings },
];

const STATUS_COLOR: Record<string, { bg: string; color: string; icon: typeof Check }> = {
  open: { bg: "#dbeafe", color: "#1d4ed8", icon: Clock },
  "in-progress": { bg: "#fef9c3", color: "#854d0e", icon: TrendingUp },
  completed: { bg: "#d1fae5", color: "#065f46", icon: Check },
  cancelled: { bg: "#fee2e2", color: "#991b1b", icon: X },
};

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
          <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "#f12236" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#fff" }}>
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }} className="truncate">{user?.name}</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#5c6b7a" }}>Customer account</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 overflow-y-auto">
        {navItems.map(({ id, label, Icon, badge }) => (
          <button
            key={id}
            onClick={() => { setActive(id); onClose?.(); }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl mb-0.5 transition-colors"
            style={{
              background: active === id ? "#fff9f9" : "transparent",
              color: active === id ? "#f12236" : "#0f1b2d",
            }}
          >
            <div className="flex items-center gap-3">
              <Icon size={17} />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: active === id ? 600 : 400, fontSize: 14 }}>{label}</span>
            </div>
            {badge && (
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#f12236", color: "#fff", fontSize: 10 }}>{badge}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-[#d8dee3]">
        <button
          onClick={() => { logout(); navigate("/"); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#5c6b7a] hover:text-[#f12236] hover:bg-[#fff9f9] transition-colors"
        >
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
      <h1 className="mb-6" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>Welcome back!</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Active jobs", val: "2", color: "#dbeafe", textColor: "#1d4ed8" },
          { label: "Total jobs", val: "8", color: "#f1eee6", textColor: "#0f1b2d" },
          { label: "Unread messages", val: "2", color: "#fef9c3", textColor: "#854d0e" },
          { label: "Saved pros", val: "5", color: "#d1fae5", textColor: "#065f46" },
        ].map(({ label, val, color, textColor }) => (
          <div key={label} className="bg-white rounded-2xl border border-[#d8dee3] p-5">
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 28, color: textColor }}>{val}</p>
            <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent jobs */}
        <div className="bg-white rounded-2xl border border-[#d8dee3] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>Recent jobs</h3>
            <button onClick={() => setSection("jobs")} className="text-[#f12236] text-sm font-semibold hover:underline" style={{ fontFamily: "Inter, sans-serif" }}>View all</button>
          </div>
          {MOCK_CUSTOMER_JOBS.slice(0, 2).map((job) => {
            const s = STATUS_COLOR[job.status];
            const StatusIcon = s.icon;
            return (
              <div key={job.id} className="flex items-start gap-3 pb-4 mb-4 border-b border-[#f1eee6] last:border-0 last:mb-0 last:pb-0">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: s.bg }}>
                  <StatusIcon size={16} color={s.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }} className="truncate">{job.title}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{job.location} · {job.budget}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold shrink-0" style={{ background: s.bg, color: s.color, fontFamily: "Inter, sans-serif", fontSize: 11 }}>
                  {job.status.replace("-", " ")}
                </span>
              </div>
            );
          })}
        </div>

        {/* Recent messages */}
        <div className="bg-white rounded-2xl border border-[#d8dee3] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>Messages</h3>
            <button onClick={() => setSection("messages")} className="text-[#f12236] text-sm font-semibold hover:underline" style={{ fontFamily: "Inter, sans-serif" }}>View all</button>
          </div>
          {MOCK_MESSAGES.slice(0, 2).map((msg) => (
            <div key={msg.id} className="flex items-start gap-3 pb-4 mb-4 border-b border-[#f1eee6] last:border-0 last:mb-0 last:pb-0">
              <div className="relative">
                <img src={msg.proImg} alt={msg.proName} className="w-9 h-9 rounded-full object-cover" />
                {msg.unread > 0 && <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#f12236] border-2 border-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>{msg.proName}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#5c6b7a" }}>{msg.time}</p>
                </div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }} className="truncate">{msg.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/post-job"
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
          style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14 }}>
          <Plus size={16} /> Post a new job
        </Link>
        <Link to="/search"
          className="flex items-center gap-2 px-6 py-3 rounded-xl border no-underline hover:bg-[#f1eee6] transition-colors"
          style={{ borderColor: "#0f1b2d", color: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14 }}>
          Browse professionals
        </Link>
      </div>
    </div>
  );
}

function JobsList() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>My Jobs</h1>
        <Link to="/post-job" className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
          style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5 }}>
          <Plus size={14} /> Post job
        </Link>
      </div>
      <div className="flex flex-col gap-4">
        {MOCK_CUSTOMER_JOBS.map((job) => {
          const s = STATUS_COLOR[job.status];
          const StatusIcon = s.icon;
          return (
            <div key={job.id} className="bg-white rounded-2xl border border-[#d8dee3] p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: s.bg }}>
                  <StatusIcon size={18} color={s.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15.5, color: "#0f1b2d" }}>{job.title}</h3>
                      <p className="mt-0.5" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>{job.trade} · {job.location}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold shrink-0 capitalize" style={{ background: s.bg, color: s.color, fontFamily: "Inter, sans-serif" }}>
                      {job.status.replace("-", " ")}
                    </span>
                  </div>
                  <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#1e2d45", lineHeight: 1.5 }}>{job.description}</p>
                  <div className="flex flex-wrap gap-4 mt-3">
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>{job.budget}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>{job.quotes} quotes received</span>
                    {job.urgent && <span className="flex items-center gap-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#dc2626" }}><AlertCircle size={12} /> Urgent</span>}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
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
          {/* Thread list */}
          <div className="w-72 shrink-0 border-r border-[#d8dee3] overflow-y-auto">
            {MOCK_MESSAGES.map((m, i) => (
              <button key={m.id} onClick={() => setActive(i)}
                className="w-full flex items-start gap-3 p-4 border-b border-[#f1eee6] text-left transition-colors"
                style={{ background: active === i ? "#fff9f9" : "#fff" }}>
                <div className="relative shrink-0">
                  <img src={m.proImg} alt={m.proName} className="w-10 h-10 rounded-full object-cover" />
                  {m.unread > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#f12236] flex items-center justify-center text-white" style={{ fontSize: 9, fontWeight: 700 }}>{m.unread}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>{m.proName}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#5c6b7a" }}>{m.time}</p>
                  </div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a", fontWeight: m.proTrade ? 500 : 400 }} className="truncate">{m.proTrade}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }} className="truncate mt-0.5">{m.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Chat area */}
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
              <div className="flex justify-end">
                <div className="max-w-xs px-4 py-2.5 rounded-2xl rounded-tr-sm" style={{ background: "#0f1b2d" }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#fff" }}>Sounds good, see you then!</p>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-[#d8dee3] flex gap-3">
              <input placeholder="Type a message…" className="flex-1 px-4 py-2.5 rounded-full border outline-none focus:border-[#f12236] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontSize: 14, borderColor: "#d8dee3" }} />
              <button className="px-4 py-2.5 rounded-full text-white transition-colors hover:bg-[#d91e2e]"
                style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5 }}>
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SavedPros() {
  return (
    <div>
      <h1 className="mb-6" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>Saved Professionals</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_PROS.slice(0, 5).map((pro) => (
          <div key={pro.id} className="bg-white rounded-2xl border border-[#d8dee3] overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-40 bg-gradient-to-br from-[#dce3ea] to-[#b9c4cf] relative">
              <img src={pro.img} alt={pro.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11.5, color: "#f12236", textTransform: "uppercase", letterSpacing: "0.4px" }}>{pro.trade}</p>
              <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15.5, color: "#0f1b2d" }}>{pro.name}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{pro.location}</p>
              <div className="flex gap-2 mt-3">
                <Link to={`/pro/${pro.id}`} className="flex-1 py-2 rounded-lg border text-center no-underline hover:bg-[#f1eee6] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, borderColor: "#0f1b2d", color: "#0f1b2d" }}>
                  Profile
                </Link>
                <button className="flex-1 py-2 rounded-lg text-white transition-colors hover:bg-[#d91e2e]"
                  style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13 }}>
                  Request
                </button>
              </div>
            </div>
          </div>
        ))}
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

export function CustomerDashboardPage() {
  const { user, isAuthenticated } = useApp();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section>("overview");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!isAuthenticated || user?.role !== "customer") {
    navigate("/login");
    return null;
  }

  return (
    <div className="flex min-h-screen" style={{ background: "#f4f6f9" }}>
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex flex-col w-60 shrink-0 bg-white border-r border-[#d8dee3]">
        <Sidebar active={section} setActive={setSection} />
      </aside>

      {/* Mobile sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" onClick={() => setMobileSidebarOpen(false)}>
          <div className="w-64 bg-white h-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <Sidebar active={section} setActive={setSection} onClose={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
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
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#f12236" }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#fff" }}>{user?.name?.charAt(0)}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <main className="flex-1 p-5 lg:p-8 overflow-y-auto">
          {section === "overview" && <Overview setSection={setSection} />}
          {section === "jobs" && <JobsList />}
          {section === "messages" && <MessagesList />}
          {section === "saved" && <SavedPros />}
          {section === "notifications" && <GenericSection title="Notifications" desc="You have 3 new notifications from professionals responding to your jobs." />}
          {section === "payments" && <GenericSection title="Payments" desc="View your payment history, invoices, and pending transactions." />}
          {section === "reviews" && <GenericSection title="Reviews" desc="Manage reviews you've left for professionals." />}
          {section === "profile" && <GenericSection title="My Profile" desc="Update your profile information, photo, and contact details." />}
          {section === "settings" && <GenericSection title="Settings" desc="Manage notifications, privacy, and account security settings." />}
        </main>
      </div>
    </div>
  );
}
