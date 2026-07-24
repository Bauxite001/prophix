import { ReactNode } from "react";
import { ChevronLeft, Star, Home, Search, Briefcase, MessageCircle, User, LayoutDashboard, DollarSign, Bell } from "lucide-react";
import { useMobile, Screen } from "../MobileContext";

export function StatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? "#fff" : "#0f1b2d";
  return (
    <div className="flex items-center justify-between px-6 shrink-0" style={{ height: 44 }}>
      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: c }}>9:41</span>
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h, i) => (
            <div key={i} style={{ width: 3, height: h, borderRadius: 1.5, background: i < 3 ? c : `${c}55` }} />
          ))}
        </div>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <circle cx="7.5" cy="9.5" r="1" fill={c} />
          <path d="M5 7.5C5.8 6.6 6.6 6.2 7.5 6.2s1.7.4 2.5 1.3" stroke={c} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M2.5 5C4 3.4 5.7 2.6 7.5 2.6s3.5.8 5 2.4" stroke={c} strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>
        <div className="flex items-center">
          <div style={{ width: 22, height: 11, borderRadius: 3, border: `1.5px solid ${c}`, padding: "1.5px 2px", boxSizing: "border-box" }}>
            <div style={{ width: "72%", height: "100%", borderRadius: 1, background: c }} />
          </div>
          <div style={{ width: 2, height: 5, borderRadius: 1, background: c, marginLeft: 1 }} />
        </div>
      </div>
    </div>
  );
}

export function MobileHeader({
  title,
  right,
  dark = false,
  showBack = true,
}: {
  title?: string;
  right?: ReactNode;
  dark?: boolean;
  showBack?: boolean;
}) {
  const { goBack, canGoBack } = useMobile();
  const tc = dark ? "#fff" : "#0f1b2d";

  return (
    <div className="flex items-center px-4 shrink-0" style={{ minHeight: 48 }}>
      <div className="w-10">
        {showBack && canGoBack && (
          <button onClick={goBack} className="w-10 h-10 flex items-center justify-center">
            <ChevronLeft size={24} color={tc} />
          </button>
        )}
      </div>
      <div className="flex-1 text-center">
        {title && <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: tc }}>{title}</span>}
      </div>
      <div className="w-10 flex justify-end">
        {right}
      </div>
    </div>
  );
}

export function StarRating({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={size}
          className={i <= Math.floor(rating) ? "text-[#f59e0b] fill-[#f59e0b]" : "text-[#d8dee3] fill-[#d8dee3]"} />
      ))}
    </div>
  );
}

function NavTab({ id, label, icon: Icon, activeTab, badge = 0, onClick }: {
  id: string; label: string; icon: typeof Home; activeTab: string; badge?: number; onClick: () => void;
}) {
  const active = activeTab === id;
  return (
    <button onClick={onClick} className="flex-1 flex flex-col items-center gap-0.5 py-2 relative">
      <div className="relative">
        <Icon size={22} color={active ? "#f12236" : "#9ca3af"} strokeWidth={active ? 2.5 : 1.8} />
        {badge > 0 && (
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#f12236] flex items-center justify-center">
            <span style={{ fontSize: 9, fontWeight: 700, color: "#fff" }}>{badge}</span>
          </div>
        )}
      </div>
      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: active ? 600 : 400, fontSize: 10, color: active ? "#f12236" : "#9ca3af" }}>
        {label}
      </span>
    </button>
  );
}

export function CustomerBottomNav({ messageBadge = 0 }: { messageBadge?: number }) {
  const { activeTab, setActiveTab, replace } = useMobile();
  const tabs: { id: string; label: string; icon: typeof Home; screen: Screen; badge?: number }[] = [
    { id: "home", label: "Home", icon: Home, screen: "customer-home" },
    { id: "search", label: "Search", icon: Search, screen: "customer-search" },
    { id: "jobs", label: "Jobs", icon: Briefcase, screen: "customer-jobs" },
    { id: "messages", label: "Messages", icon: MessageCircle, screen: "customer-messages", badge: messageBadge },
    { id: "profile", label: "Profile", icon: User, screen: "customer-profile" },
  ];
  return (
    <div className="flex border-t border-[#e5e7eb] bg-white shrink-0" style={{ paddingBottom: 20 }}>
      {tabs.map(t => (
        <NavTab key={t.id} id={t.id} label={t.label} icon={t.icon} activeTab={activeTab}
          badge={t.badge} onClick={() => { setActiveTab(t.id); replace(t.screen); }} />
      ))}
    </div>
  );
}

export function ProBottomNav({ messageBadge = 0 }: { messageBadge?: number }) {
  const { activeTab, setActiveTab, replace } = useMobile();
  const tabs: { id: string; label: string; icon: typeof Home; screen: Screen; badge?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, screen: "pro-dashboard" },
    { id: "jobs", label: "Jobs", icon: Briefcase, screen: "pro-jobs" },
    { id: "messages", label: "Messages", icon: MessageCircle, screen: "pro-messages", badge: messageBadge },
    { id: "earnings", label: "Earnings", icon: DollarSign, screen: "pro-earnings" },
    { id: "profile", label: "Profile", icon: User, screen: "pro-profile" },
  ];
  return (
    <div className="flex border-t border-[#e5e7eb] bg-white shrink-0" style={{ paddingBottom: 20 }}>
      {tabs.map(t => (
        <NavTab key={t.id} id={t.id} label={t.label} icon={t.icon} activeTab={activeTab}
          badge={t.badge} onClick={() => { setActiveTab(t.id); replace(t.screen); }} />
      ))}
    </div>
  );
}

export function BellButton({ onPress }: { onPress: () => void }) {
  return (
    <button onClick={onPress} className="w-10 h-10 flex items-center justify-center relative">
      <Bell size={22} color="#0f1b2d" />
      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#f12236]" />
    </button>
  );
}

export function RedButton({ label, onPress, disabled = false }: { label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <button onClick={onPress} disabled={disabled}
      className="w-full py-4 rounded-2xl text-white transition-colors"
      style={{ background: disabled ? "#f18090" : "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16 }}>
      {label}
    </button>
  );
}

export function OutlineButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <button onClick={onPress}
      className="w-full py-4 rounded-2xl border transition-colors hover:bg-[#f1eee6]"
      style={{ borderColor: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 16, color: "#0f1b2d" }}>
      {label}
    </button>
  );
}

export function MobileInput({ label, placeholder, type = "text", value, onChange, suffix }: {
  label: string; placeholder: string; type?: string;
  value: string; onChange: (v: string) => void; suffix?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>{label}</label>
      <div className="relative flex items-center">
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3.5 rounded-xl border outline-none focus:border-[#f12236] transition-colors bg-white"
          style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }}
        />
        {suffix && <div className="absolute right-3">{suffix}</div>}
      </div>
    </div>
  );
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 11, color: "#5c6b7a", textTransform: "uppercase", letterSpacing: "0.6px" }}>
      {children}
    </p>
  );
}

export function Divider() {
  return <div className="h-px bg-[#f1eee6] mx-4" />;
}
