import { useState } from "react";
import { Link } from "react-router";
import { Mail, Phone, MapPin, Check, MessageCircle, Clock } from "lucide-react";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      <section className="bg-white border-b border-[#d8dee3] py-14 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>Contact</span>
          </div>
          <h1 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 44px)", color: "#0f1b2d" }}>Get in touch</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#5c6b7a" }}>
            We'd love to hear from you. Send us a message and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-12">
        <div className="lg:grid lg:grid-cols-3 gap-10">
          {/* Info */}
          <div>
            <div className="flex flex-col gap-6 mb-8">
              {[
                { Icon: Mail, label: "Email us", value: "hello@prophix.ng", sub: "We reply within 24 hours" },
                { Icon: Phone, label: "Call us", value: "+234 800 PRO-HIXX", sub: "Mon–Fri, 8am – 6pm" },
                { Icon: MapPin, label: "Our office", value: "14 Adeola Odeku Street", sub: "Victoria Island, Lagos" },
              ].map(({ Icon, label, value, sub }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#f1eee6" }}>
                    <Icon size={20} color="#f12236" />
                  </div>
                  <div>
                    <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>{label}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d" }}>{value}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-[#d8dee3] p-5 flex flex-col gap-3">
              {[
                { Icon: MessageCircle, label: "Live chat", desc: "Chat with us now" },
                { Icon: Clock, label: "Response time", desc: "Under 24 hours" },
              ].map(({ Icon, label, desc }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon size={16} className="text-[#5c6b7a]" />
                  <div>
                    <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>{label}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 mt-8 lg:mt-0">
            <div className="bg-white rounded-2xl border border-[#d8dee3] p-6 lg:p-8">
              {sent ? (
                <div className="flex flex-col items-center text-center py-10">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ background: "#d1fae5" }}>
                    <Check size={28} color="#1c8a5e" strokeWidth={2.5} />
                  </div>
                  <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 22, color: "#0f1b2d" }}>Message sent!</h3>
                  <p className="mt-2 mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "#5c6b7a" }}>
                    Thanks for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button onClick={() => setSent(false)} style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: "#f12236" }}>Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>Send us a message</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Full name *</label>
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                        placeholder="Chidi Okonkwo"
                        className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 14, borderColor: "#d8dee3" }} />
                    </div>
                    <div>
                      <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Email address *</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 14, borderColor: "#d8dee3" }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Subject</label>
                    <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: 14, borderColor: "#d8dee3" }} />
                  </div>
                  <div>
                    <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Message *</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5}
                      placeholder="Tell us more about your query…"
                      className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] resize-none transition-colors"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: 14, borderColor: "#d8dee3" }} />
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full py-3.5 rounded-xl text-white transition-colors"
                    style={{ background: loading ? "#f18090" : "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                    {loading ? "Sending…" : "Send message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
