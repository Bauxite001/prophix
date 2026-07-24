import { useState } from "react";
import { Link } from "react-router";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    category: "For Customers",
    items: [
      { q: "How does Prophix work?", a: "Post your job, receive quotes from verified professionals, compare them, and hire the best fit. You can also browse profiles directly and request a professional. Payment is made securely through the platform." },
      { q: "Is it free to post a job?", a: "Yes, posting a job on Prophix is completely free for customers. You only pay when you hire a professional and they complete the work." },
      { q: "How are professionals verified?", a: "Every professional goes through identity verification, trade certification checks, and background screening before being listed on Prophix. We verify licences with relevant regulatory bodies." },
      { q: "What happens if I'm not satisfied with the work?", a: "Prophix offers dispute resolution support. Contact our team and we'll investigate the issue. All payments are held until job completion, so your money is protected." },
      { q: "Which states does Prophix cover?", a: "Prophix operates across all 36 states of Nigeria and the Federal Capital Territory (FCT). You can search and hire professionals nationwide." },
      { q: "Can I pay in cash?", a: "We strongly recommend using our in-app payment system for full protection. Cash payments are not covered by our dispute resolution policy." },
    ],
  },
  {
    category: "For Professionals",
    items: [
      { q: "How do I register as a professional?", a: "Sign up, select 'Professional' as your role, complete your profile, upload your trade certifications, and submit for verification. Once approved, you'll start receiving job notifications." },
      { q: "Is there a fee to join as a professional?", a: "Creating a basic account is free. Prophix charges a small service fee on completed jobs. There are no upfront or monthly fees." },
      { q: "How do I receive payment?", a: "Payments are released to your Prophix wallet once the customer confirms job completion. You can withdraw to your Nigerian bank account within 1–2 business days." },
      { q: "What documents do I need for verification?", a: "You'll need a valid government ID, trade certification or licence, and recent proof of address. Some trades may require additional documents." },
      { q: "Can I set my own rates?", a: "Yes. You set your own hourly rate or quote each job individually. Prophix provides market rate guidelines to help you stay competitive." },
    ],
  },
  {
    category: "Payments & Safety",
    items: [
      { q: "Is my payment secure?", a: "Yes. Prophix uses escrow-style payment protection. Funds are held after payment and released to the professional only after job completion is confirmed." },
      { q: "What payment methods are accepted?", a: "We accept bank transfers, debit/credit cards, and USSD payments. All transactions are encrypted and secured." },
      { q: "What is Prophix's dispute resolution process?", a: "If there's a disagreement, both parties submit their case to our team. We review the evidence and mediate a fair resolution, which may include a refund or partial payment." },
    ],
  },
];

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#f1eee6] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-5 text-left"
      >
        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: "#0f1b2d", lineHeight: 1.4 }}>{q}</span>
        <ChevronDown size={18} className={`text-[#5c6b7a] shrink-0 mt-0.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <p className="pb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "#5c6b7a", lineHeight: 1.65 }}>{a}</p>
      )}
    </div>
  );
}

export function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("For Customers");

  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      <section className="bg-white border-b border-[#d8dee3] py-14 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>FAQ</span>
          </div>
          <h1 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 44px)", color: "#0f1b2d" }}>
            Frequently asked questions
          </h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#5c6b7a" }}>
            Everything you need to know about Prophix.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-12">
        <div className="lg:grid lg:grid-cols-4 gap-10">
          {/* Category nav */}
          <aside className="mb-8 lg:mb-0">
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
              {faqs.map(({ category }) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="px-4 py-2.5 rounded-xl text-left whitespace-nowrap transition-colors"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: activeCategory === category ? 600 : 400,
                    fontSize: 14,
                    background: activeCategory === category ? "#f12236" : "transparent",
                    color: activeCategory === category ? "#fff" : "#5c6b7a",
                  }}>
                  {category}
                </button>
              ))}
            </div>
          </aside>

          {/* FAQ items */}
          <div className="lg:col-span-3">
            {faqs.filter((f) => f.category === activeCategory).map(({ category, items }) => (
              <div key={category} className="bg-white rounded-2xl border border-[#d8dee3] px-6 py-2">
                {items.map((item) => (
                  <FAQ key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            ))}

            <div className="mt-10 rounded-2xl p-7" style={{ background: "#0f1b2d" }}>
              <h3 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#fff" }}>Still have questions?</h3>
              <p className="mb-5" style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "rgba(255,255,255,0.6)" }}>Our support team is here to help you, anytime.</p>
              <Link to="/contact" className="flex items-center gap-2 no-underline w-fit px-6 py-3 rounded-xl text-white hover:bg-[#d91e2e] transition-colors"
                style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14 }}>
                Contact support <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
