import { useState } from "react";
import { MapPin, Shield, Clock, Heart, Share2, Check, ChevronDown, ChevronRight } from "lucide-react";
import { useMobile } from "../MobileContext";
import { StatusBar, MobileHeader, StarRating, RedButton, OutlineButton } from "../components/MobileUI";
import { MOCK_PROS } from "../../data/mockData";
import { TRADES, NIGERIA_STATES } from "../../data/nigeriaLocations";

/* ── Pro Detail ─────────────────────────────────────── */
export function ProDetailScreen() {
  const { params, navigate, goBack } = useMobile();
  const pro = MOCK_PROS.find(p => p.id === params.proId) || MOCK_PROS[0];
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"overview" | "reviews">("overview");
  const [requested, setRequested] = useState(false);

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <div className="relative shrink-0" style={{ height: 240 }}>
        <img src={pro.img} alt={pro.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 40%, rgba(0,0,0,0.6) 80%)" }} />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0" style={{ paddingTop: 44 }}>
          <div className="flex items-center justify-between px-4">
            <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
              <span style={{ color: "#fff", fontSize: 20 }}>←</span>
            </button>
            <div className="flex gap-2">
              <button onClick={() => setSaved(!saved)} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
                <Heart size={18} color="#fff" fill={saved ? "#fff" : "none"} />
              </button>
              <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
                <Share2 size={18} color="#fff" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom overlay */}
        <div className="absolute bottom-4 left-5 right-5">
          <span className="px-2 py-0.5 rounded-full mb-2 inline-block" style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 10.5, color: "#fff", textTransform: "uppercase" }}>
            {pro.trade}
          </span>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#fff", lineHeight: 1.1 }}>{pro.name}</p>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1">
              <Shield size={12} color="#1c8a5e" />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11.5, color: "#fff" }}>Verified</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={12} color="rgba(255,255,255,0.7)" />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "rgba(255,255,255,0.8)" }}>{pro.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="flex border-b border-[#d8dee3] shrink-0" style={{ background: "#fff" }}>
        {[
          { v: pro.rating, l: "Rating" },
          { v: pro.reviews, l: "Reviews" },
          { v: pro.jobs, l: "Jobs done" },
          { v: `${pro.yearsExp}yr`, l: "Experience" },
        ].map(s => (
          <div key={s.l} className="flex-1 py-3 flex flex-col items-center border-r last:border-0" style={{ borderColor: "#d8dee3" }}>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>{s.v}</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10.5, color: "#5c6b7a" }}>{s.l}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#d8dee3] shrink-0" style={{ background: "#fff" }}>
        {(["overview", "reviews"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="flex-1 py-3 capitalize border-b-2 transition-colors"
            style={{
              fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14,
              borderBottomColor: tab === t ? "#f12236" : "transparent",
              color: tab === t ? "#f12236" : "#5c6b7a",
            }}>
            {t}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {tab === "overview" ? (
          <div>
            <div className="flex items-center gap-2 mb-4 p-3 rounded-2xl" style={{ background: pro.available ? "#d1fae5" : "#f3f4f6" }}>
              <div className={`w-2.5 h-2.5 rounded-full ${pro.available ? "bg-[#1c8a5e]" : "bg-gray-400"}`} />
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: pro.available ? "#1c8a5e" : "#6b7280" }}>
                {pro.available ? "Available for new jobs" : "Currently unavailable"}
              </span>
            </div>

            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d", marginBottom: 6 }}>About</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#1e2d45", lineHeight: 1.6, marginBottom: 16 }}>{pro.bio}</p>

            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "#0f1b2d", marginBottom: 8 }}>Skills</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {pro.skills.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-full border" style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 12.5, color: "#0f1b2d", borderColor: "#d8dee3" }}>
                  {s}
                </span>
              ))}
            </div>

            <div className="p-4 rounded-2xl" style={{ background: "#f1eee6" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d", marginBottom: 8 }}>Prophix guarantees</p>
              {["Licensed & verified professional", "Secure payment protection", "Dispute resolution support"].map(g => (
                <div key={g} className="flex items-center gap-2 mb-2">
                  <Check size={13} color="#1c8a5e" />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{g}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {[
              { name: "Funke O.", rating: 5, comment: "Excellent work! Very professional and came on time.", date: "Jun 2026" },
              { name: "David A.", rating: 5, comment: "Wiring done perfectly. Cleaned up after himself.", date: "May 2026" },
              { name: "Chuka N.", rating: 4, comment: "Good work overall. Slight delay but quality was solid.", date: "Apr 2026" },
            ].map((r, i) => (
              <div key={i} className="pb-4 mb-4 border-b last:border-0" style={{ borderColor: "#f1eee6" }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#f1eee6" }}>
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 12, color: "#0f1b2d" }}>{r.name[0]}</span>
                    </div>
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>{r.name}</span>
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#9ca3af" }}>{r.date}</span>
                </div>
                <StarRating rating={r.rating} />
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#1e2d45", lineHeight: 1.5, marginTop: 6 }}>{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="px-5 py-4 border-t border-[#d8dee3] shrink-0" style={{ background: "#fff", paddingBottom: 28 }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d" }}>₦{pro.hourlyRate.toLocaleString()}</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>per hour</p>
          </div>
          <div className="flex items-center gap-1">
            <StarRating rating={pro.rating} />
            <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d" }}>{pro.rating}</span>
          </div>
        </div>
        <button onClick={() => setRequested(!requested)} disabled={!pro.available}
          className="w-full py-4 rounded-2xl text-white"
          style={{ background: requested ? "#1c8a5e" : pro.available ? "#f12236" : "#d8dee3", fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16 }}>
          {requested ? "✓ Request sent!" : `Request ${pro.name.split(" ")[0]}`}
        </button>
      </div>
    </div>
  );
}

/* ── Post Job Flow ───────────────────────────────────── */
export function PostJobScreen() {
  const { navigate } = useMobile();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title: "", trade: "", state: "", description: "", budget: "", when: "" });
  const set = (k: keyof typeof form) => (v: string) => setForm(f => ({ ...f, [k]: v }));

  if (step === 3) {
    return (
      <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
        <StatusBar />
        <MobileHeader title="Review job post" />
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a", marginBottom: 16 }}>
            Review the details below before posting.
          </p>
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #d8dee3" }}>
            {[
              { label: "Job title", value: form.title || "Fix electrical fault" },
              { label: "Trade", value: form.trade || "Electrician" },
              { label: "Location", value: form.state || "Lagos" },
              { label: "Budget", value: form.budget || "₦25,000 – ₦40,000" },
              { label: "When needed", value: form.when || "As soon as possible" },
            ].map((row, i, arr) => (
              <div key={row.label} className="flex justify-between px-4 py-3"
                style={{ background: "#fff", borderBottom: i < arr.length - 1 ? "1px solid #f1eee6" : "none" }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a" }}>{row.label}</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>{row.value}</span>
              </div>
            ))}
          </div>
          {form.description && (
            <div className="mt-3 p-4 rounded-2xl" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#5c6b7a", marginBottom: 4 }}>Description</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", lineHeight: 1.5 }}>{form.description}</p>
            </div>
          )}
          <div className="mt-5 p-3 rounded-2xl flex items-center gap-2" style={{ background: "#f0fdf8" }}>
            <Check size={14} color="#1c8a5e" />
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#1c8a5e" }}>Your job will be shared with verified professionals in your area.</p>
          </div>
        </div>
        <div className="px-5 py-4 border-t border-[#d8dee3]" style={{ background: "#fff", paddingBottom: 28 }}>
          <RedButton label="Post this job" onPress={() => navigate("post-job-success")} />
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
        <StatusBar />
        <MobileHeader title="Post a job" />
        <div className="flex gap-1.5 px-5 mb-5">
          {[1, 2, 3].map(i => <div key={i} className="flex-1 h-1 rounded-full" style={{ background: i <= step ? "#f12236" : "#d8dee3" }} />)}
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-5 flex flex-col gap-4">
          <div>
            <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>Budget range</label>
            <div className="grid grid-cols-2 gap-2">
              {["₦10k–₦25k", "₦25k–₦50k", "₦50k–₦100k", "₦100k+"].map(b => (
                <button key={b} onClick={() => set("budget")(b)}
                  className="py-3 rounded-xl border text-center transition-colors"
                  style={{
                    fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13,
                    borderColor: form.budget === b ? "#f12236" : "#d8dee3",
                    background: form.budget === b ? "#fff3f4" : "#fff",
                    color: form.budget === b ? "#f12236" : "#0f1b2d",
                  }}>{b}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>When do you need it?</label>
            <div className="flex flex-col gap-2">
              {["As soon as possible", "Within 24 hours", "Within a week", "This month", "Flexible"].map(w => (
                <button key={w} onClick={() => set("when")(w)}
                  className="py-3.5 px-4 rounded-xl border text-left transition-colors flex items-center justify-between"
                  style={{
                    fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14,
                    borderColor: form.when === w ? "#f12236" : "#d8dee3",
                    background: form.when === w ? "#fff3f4" : "#fff",
                    color: form.when === w ? "#f12236" : "#0f1b2d",
                  }}>
                  {w}
                  {form.when === w && <Check size={16} color="#f12236" />}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2">
            <RedButton label="Review job post" onPress={() => setStep(3)} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Post a job" />
      <div className="flex gap-1.5 px-5 mb-5">
        {[1, 2, 3].map(i => <div key={i} className="flex-1 h-1 rounded-full" style={{ background: i <= step ? "#f12236" : "#d8dee3" }} />)}
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-5 flex flex-col gap-4">
        <div>
          <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>Job title</label>
          <input value={form.title} onChange={e => set("title")(e.target.value)}
            placeholder="e.g. Fix electrical fault in living room"
            className="w-full px-4 py-3.5 rounded-xl border outline-none focus:border-[#f12236] bg-white"
            style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }} />
        </div>
        <div>
          <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>Trade needed</label>
          <div className="relative">
            <select value={form.trade} onChange={e => set("trade")(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border outline-none bg-white appearance-none"
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: form.trade ? "#0f1b2d" : "#9ca3af", borderColor: "#d8dee3" }}>
              <option value="">Select a trade</option>
              {TRADES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5c6b7a] pointer-events-none" />
          </div>
        </div>
        <div>
          <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>State</label>
          <div className="relative">
            <select value={form.state} onChange={e => set("state")(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border outline-none bg-white appearance-none"
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: form.state ? "#0f1b2d" : "#9ca3af", borderColor: "#d8dee3" }}>
              <option value="">Select state</option>
              {NIGERIA_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5c6b7a] pointer-events-none" />
          </div>
        </div>
        <div>
          <label className="block mb-1.5" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>Description</label>
          <textarea value={form.description} onChange={e => set("description")(e.target.value)}
            placeholder="Describe your job in detail — what needs to be done, any relevant context…"
            rows={4}
            className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] resize-none bg-white"
            style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }} />
        </div>
        <RedButton label="Continue" onPress={() => setStep(2)} />
      </div>
    </div>
  );
}

export function PostJobSuccessScreen() {
  const { navigate } = useMobile();
  return (
    <div className="flex flex-col items-center justify-center h-full px-7 text-center" style={{ background: "#faf8f4" }}>
      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ background: "#d1fae5" }}>
        <Check size={44} color="#1c8a5e" strokeWidth={2.5} />
      </div>
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 11, color: "#f12236", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>
        Job posted!
      </p>
      <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d", marginBottom: 12, lineHeight: 1.15 }}>
        Your job is live
      </h2>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.6, marginBottom: 32 }}>
        Verified professionals in your area will see your job and send quotes. You'll be notified when offers arrive.
      </p>
      <div className="flex flex-col gap-3 w-full">
        <RedButton label="View my jobs" onPress={() => { navigate("customer-jobs"); }} />
        <OutlineButton label="Post another job" onPress={() => navigate("post-job")} />
      </div>
    </div>
  );
}

/* ── Notifications ─────────────────────────────────── */
export function NotificationsScreen() {
  const notifications = [
    { icon: "💬", title: "New quote from Amaka Eze", body: "Amaka sent a quote for your bathroom job.", time: "5 min ago", unread: true },
    { icon: "✅", title: "Job completed", body: "Bashir Musa marked your tiling job as complete.", time: "2h ago", unread: true },
    { icon: "⭐", title: "Leave a review", body: "How was your experience with Chidi Okonkwo?", time: "1d ago", unread: false },
    { icon: "🔔", title: "New professional in your area", body: "A new electrician joined in Surulere, Lagos.", time: "2d ago", unread: false },
    { icon: "💳", title: "Payment confirmed", body: "₦55,000 paid to Emeka Obi for mason job.", time: "3d ago", unread: false },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Notifications" />
      <div className="flex-1 overflow-y-auto">
        {notifications.map((n, i) => (
          <div key={i} className="flex items-start gap-3 px-4 py-4 border-b"
            style={{ background: n.unread ? "#fff" : "transparent", borderColor: "#f1eee6" }}>
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: n.unread ? "#fff3f4" : "#f1eee6" }}>
              <span style={{ fontSize: 20 }}>{n.icon}</span>
            </div>
            <div className="flex-1">
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: n.unread ? 700 : 500, fontSize: 14, color: "#0f1b2d", marginBottom: 2 }}>
                {n.title}
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", lineHeight: 1.4, marginBottom: 4 }}>{n.body}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#9ca3af" }}>{n.time}</p>
            </div>
            {n.unread && <div className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style={{ background: "#f12236" }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Settings ──────────────────────────────────────── */
export function SettingsScreen() {
  const [notifs, setNotifs] = useState(true);
  const [marketing, setMarketing] = useState(false);

  const Toggle = ({ val, onChange }: { val: boolean; onChange: () => void }) => (
    <button onClick={onChange} className="w-12 h-6 rounded-full relative transition-colors"
      style={{ background: val ? "#f12236" : "#d8dee3" }}>
      <div className="w-4 h-4 bg-white rounded-full absolute top-1 transition-all shadow"
        style={{ left: val ? 26 : 4 }} />
    </button>
  );

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Settings" />
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {[
          {
            title: "Notifications",
            items: [
              { label: "Push notifications", sub: "Job updates and messages", toggle: notifs, onToggle: () => setNotifs(!notifs) },
              { label: "Marketing emails", sub: "Tips, promotions, and news", toggle: marketing, onToggle: () => setMarketing(!marketing) },
            ],
          },
          {
            title: "Privacy & Security",
            items: [
              { label: "Two-factor authentication", sub: "Add extra security to your account", arrow: true },
              { label: "Privacy settings", sub: "Control who sees your profile", arrow: true },
              { label: "Change password", sub: "Update your account password", arrow: true },
            ],
          },
          {
            title: "App",
            items: [
              { label: "Language", sub: "English", arrow: true },
              { label: "Clear cache", sub: "Free up storage space", arrow: true },
            ],
          },
          {
            title: "Danger Zone",
            items: [
              { label: "Deactivate account", sub: "Temporarily disable your account", arrow: true, danger: true },
              { label: "Delete account", sub: "Permanently delete your data", arrow: true, danger: true },
            ],
          },
        ].map(group => (
          <div key={group.title} className="mb-5">
            <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 11, color: "#5c6b7a", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>
              {group.title}
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #d8dee3" }}>
              {group.items.map((item: any, i) => (
                <div key={item.label}
                  className="flex items-center gap-3 px-4 py-3.5 bg-white"
                  style={{ borderBottom: i < group.items.length - 1 ? "1px solid #f1eee6" : "none" }}>
                  <div className="flex-1">
                    <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14.5, color: item.danger ? "#dc2626" : "#0f1b2d" }}>
                      {item.label}
                    </p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#9ca3af" }}>{item.sub}</p>
                  </div>
                  {item.toggle !== undefined && <Toggle val={item.toggle} onChange={item.onToggle} />}
                  {item.arrow && <ChevronRight size={16} color="#9ca3af" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Saved Pros ────────────────────────────────────── */
export function SavedProsScreen() {
  const { navigate } = useMobile();
  const saved = MOCK_PROS.slice(0, 3);

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Saved professionals" />
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {saved.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <span style={{ fontSize: 48, marginBottom: 12 }}>❤️</span>
            <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 18, color: "#0f1b2d", marginBottom: 6 }}>No saved pros yet</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Tap the heart on any professional to save them here.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {saved.map(pro => (
              <button key={pro.id} onClick={() => navigate("pro-detail", { proId: pro.id })}
                className="flex items-center gap-4 p-3 rounded-2xl text-left"
                style={{ background: "#fff", border: "1px solid #d8dee3" }}>
                <img src={pro.img} alt={pro.name} className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                <div className="flex-1">
                  <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 11, color: "#f12236", textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 2 }}>{pro.trade}</p>
                  <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15.5, color: "#0f1b2d", marginBottom: 3 }}>{pro.name}</p>
                  <div className="flex items-center gap-1.5">
                    <StarRating rating={pro.rating} size={11} />
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>{pro.rating}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{pro.location}</span>
                  </div>
                </div>
                <Heart size={20} color="#f12236" fill="#f12236" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Payment ───────────────────────────────────────── */
export function PaymentScreen() {
  const { navigate } = useMobile();
  const [method, setMethod] = useState("card");

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Payment" />
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="p-4 rounded-2xl mb-5" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#5c6b7a", marginBottom: 4 }}>Amount to pay</p>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 32, color: "#0f1b2d" }}>₦55,000</p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a" }}>Job: Rewire 2-bedroom flat · Chidi Okonkwo</p>
        </div>

        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d", marginBottom: 10 }}>Payment method</p>
        {[
          { id: "card", label: "Debit / Credit card", icon: "💳", sub: "Visa, Mastercard, Verve" },
          { id: "transfer", label: "Bank transfer", icon: "🏦", sub: "Direct to Prophix escrow" },
          { id: "ussd", label: "USSD", icon: "📱", sub: "*737# and others" },
        ].map(m => (
          <button key={m.id} onClick={() => setMethod(m.id)}
            className="w-full flex items-center gap-3 p-4 rounded-2xl border mb-3 text-left"
            style={{ background: "#fff", borderColor: method === m.id ? "#f12236" : "#d8dee3", borderWidth: method === m.id ? 2 : 1 }}>
            <span style={{ fontSize: 22 }}>{m.icon}</span>
            <div className="flex-1">
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14.5, color: "#0f1b2d" }}>{m.label}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{m.sub}</p>
            </div>
            <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
              style={{ borderColor: method === m.id ? "#f12236" : "#d8dee3" }}>
              {method === m.id && <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#f12236" }} />}
            </div>
          </button>
        ))}

        <div className="p-3 rounded-2xl flex items-center gap-2" style={{ background: "#f0fdf8" }}>
          <Shield size={14} color="#1c8a5e" />
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#1c8a5e" }}>
            Funds are held in escrow until job completion — 100% protected.
          </p>
        </div>
      </div>
      <div className="px-5 py-4 border-t border-[#d8dee3]" style={{ background: "#fff", paddingBottom: 28 }}>
        <RedButton label="Pay ₦55,000 securely" onPress={() => navigate("payment-success")} />
      </div>
    </div>
  );
}

export function PaymentSuccessScreen() {
  const { navigate } = useMobile();
  return (
    <div className="flex flex-col items-center justify-center h-full px-7 text-center" style={{ background: "#faf8f4" }}>
      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ background: "#d1fae5" }}>
        <Check size={44} color="#1c8a5e" strokeWidth={2.5} />
      </div>
      <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 26, color: "#0f1b2d", marginBottom: 8 }}>Payment sent!</h2>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.6, marginBottom: 10 }}>
        ₦55,000 is now held securely in escrow. It will be released to Chidi Okonkwo once you confirm the job is complete.
      </p>
      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600, fontSize: 12, color: "#9ca3af", marginBottom: 32 }}>
        Ref: PRPHX-2026071401
      </p>
      <RedButton label="Back to jobs" onPress={() => navigate("customer-jobs")} />
    </div>
  );
}

/* ── Help Center ───────────────────────────────────── */
export function HelpScreen() {
  const faqs = [
    { q: "How do I find a verified professional?", a: "Use the Search tab to browse by trade, location, and rating. All listed pros are background-checked." },
    { q: "Is my payment secure?", a: "Yes. Prophix uses escrow payments — funds are only released after you confirm job completion." },
    { q: "What trades does Prophix cover?", a: "Electricians, plumbers, tilers, masons, carpenters, solar installers, painters, roofers, and more." },
    { q: "How do I become a professional?", a: "Register as a professional, complete ID verification, upload your certifications, and set your availability." },
    { q: "What if I have a dispute?", a: "Contact support through the app. Our team reviews disputes and mediates within 48 hours." },
  ];
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="Help & support" />
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Contact options */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            { icon: "💬", label: "Live chat", sub: "Avg response: 3 min" },
            { icon: "📧", label: "Email support", sub: "support@prophix.ng" },
            { icon: "📞", label: "Call us", sub: "+234 800 PROPHIX" },
            { icon: "📖", label: "Documentation", sub: "Guides & tutorials" },
          ].map(opt => (
            <div key={opt.label} className="p-4 rounded-2xl flex flex-col gap-1" style={{ background: "#fff", border: "1px solid #d8dee3" }}>
              <span style={{ fontSize: 22 }}>{opt.icon}</span>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13.5, color: "#0f1b2d" }}>{opt.label}</p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11.5, color: "#5c6b7a" }}>{opt.sub}</p>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d", marginBottom: 10 }}>
          Frequently asked questions
        </p>
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #d8dee3" }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: i < faqs.length - 1 ? "1px solid #f1eee6" : "none", background: "#fff" }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-4 text-left">
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#0f1b2d", flex: 1, marginRight: 8 }}>
                  {faq.q}
                </span>
                <ChevronDown size={16} color="#5c6b7a" style={{ transform: open === i ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
              </button>
              {open === i && (
                <div className="px-4 pb-4">
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a", lineHeight: 1.6 }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── About ─────────────────────────────────────────── */
export function AboutScreen() {
  return (
    <div className="flex flex-col h-full" style={{ background: "#faf8f4" }}>
      <StatusBar />
      <MobileHeader title="About Prophix" />
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="flex flex-col items-center py-6 mb-6">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-3" style={{ background: "#f12236" }}>
            <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 900, fontSize: 36, color: "#fff" }}>P</span>
          </div>
          <p style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d" }}>Prophix</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#9ca3af", letterSpacing: "1px", marginTop: 2 }}>
            Version 1.0.0
          </p>
        </div>

        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "#5c6b7a", lineHeight: 1.7, marginBottom: 20, textAlign: "center" }}>
          Prophix connects Nigerian households and businesses with verified, licensed technical professionals — making it easy to find, hire, and pay with confidence.
        </p>

        <div className="rounded-2xl overflow-hidden mb-5" style={{ border: "1px solid #d8dee3" }}>
          {[
            { label: "Website", value: "prophix.ng" },
            { label: "Email", value: "hello@prophix.ng" },
            { label: "Instagram", value: "@prophixng" },
            { label: "Twitter / X", value: "@prophixng" },
          ].map((row, i, arr) => (
            <div key={row.label} className="flex items-center justify-between px-4 py-3.5 bg-white"
              style={{ borderBottom: i < arr.length - 1 ? "1px solid #f1eee6" : "none" }}>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>{row.label}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#f12236" }}>{row.value}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mb-5">
          <button className="flex-1 py-3 rounded-2xl border text-center"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, borderColor: "#d8dee3", color: "#0f1b2d" }}>
            Terms of service
          </button>
          <button className="flex-1 py-3 rounded-2xl border text-center"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, borderColor: "#d8dee3", color: "#0f1b2d" }}>
            Privacy policy
          </button>
        </div>

        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#9ca3af", textAlign: "center" }}>
          © 2026 Prophix Technologies Ltd. · Made with ❤️ in Nigeria 🇳🇬
        </p>
      </div>
    </div>
  );
}
