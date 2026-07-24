import { Link } from "react-router";

const sections = [
  { title: "1. Acceptance of Terms", body: "By accessing or using the Prophix platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, do not use the platform." },
  { title: "2. Platform Description", body: "Prophix is an online marketplace that connects customers with verified technical tradespeople in Nigeria. We facilitate connections but are not a party to any service agreement between customers and professionals." },
  { title: "3. User Accounts", body: "You must register an account to use key features of the platform. You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. You must provide accurate and complete information during registration." },
  { title: "4. Professional Verification", body: "Professionals on Prophix are required to submit identity documents, trade certifications, and pass a background check. Prophix verifies the information provided but does not guarantee the accuracy of all credentials." },
  { title: "5. Payments", body: "All payments through Prophix are processed via our secure payment system. Prophix charges a service fee on completed jobs. Funds are held in escrow until job completion is confirmed by the customer." },
  { title: "6. Prohibited Activities", body: "You may not use Prophix to facilitate transactions outside the platform, post false information, harass other users, or engage in any fraudulent activity. Violation may result in account suspension or termination." },
  { title: "7. Dispute Resolution", body: "In the event of a dispute between a customer and professional, Prophix offers mediation services. Prophix's decision in mediated disputes is final. Unresolved disputes may be escalated to arbitration." },
  { title: "8. Limitation of Liability", body: "Prophix is not liable for the quality of services provided by professionals, personal injury, property damage, or any indirect or consequential losses arising from use of the platform." },
  { title: "9. Modifications", body: "Prophix reserves the right to modify these Terms at any time. We will notify users of material changes via email or platform notification. Continued use after changes constitutes acceptance." },
  { title: "10. Governing Law", body: "These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes shall be subject to the exclusive jurisdiction of the courts of Lagos State, Nigeria." },
];

export function TermsPage() {
  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      <section className="bg-white border-b border-[#d8dee3] py-12 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>Terms of Service</span>
          </div>
          <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(26px, 4vw, 40px)", color: "#0f1b2d" }}>Terms of Service</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Last updated: 1 July 2026</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <p className="mb-8" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.65 }}>
          Please read these Terms of Service carefully before using the Prophix platform operated by Prophix Handyman Ltd.
        </p>
        {sections.map(({ title, body }) => (
          <div key={title} className="mb-7">
            <h2 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#0f1b2d" }}>{title}</h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "#5c6b7a", lineHeight: 1.7 }}>{body}</p>
          </div>
        ))}
        <div className="mt-10 p-5 rounded-2xl" style={{ background: "#f1eee6" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>
            Questions about these Terms?{" "}
            <Link to="/contact" style={{ color: "#f12236", textDecoration: "none", fontWeight: 600 }}>Contact us</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
