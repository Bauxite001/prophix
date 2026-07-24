import { Link } from "react-router";

const sections = [
  { title: "1. Information We Collect", body: "We collect information you provide during registration (name, email, phone, address), profile information, transaction data, and usage data such as pages viewed and searches made." },
  { title: "2. How We Use Your Information", body: "We use your information to operate the platform, verify professional credentials, process payments, send service notifications, improve user experience, and comply with legal obligations." },
  { title: "3. Information Sharing", body: "We share your information with professionals you hire, payment processors, identity verification services, and law enforcement when required. We do not sell your personal data to third parties." },
  { title: "4. Data Security", body: "We implement industry-standard security measures including encryption in transit and at rest, access controls, and regular security audits. However, no system is completely secure." },
  { title: "5. Cookies", body: "We use cookies and similar technologies to operate the platform, remember your preferences, and analyse usage. You can control cookies through your browser settings." },
  { title: "6. Data Retention", body: "We retain your data for as long as your account is active or as needed to provide services. You can request deletion of your account and associated data at any time." },
  { title: "7. Your Rights", body: "You have the right to access, correct, and delete your personal data. You may also object to processing or request data portability. Contact us at privacy@prophix.ng to exercise these rights." },
  { title: "8. Children's Privacy", body: "Prophix is not intended for users under 18 years of age. We do not knowingly collect personal information from minors." },
  { title: "9. Contact Us", body: "For privacy-related enquiries, contact our Data Protection Officer at privacy@prophix.ng or write to us at Prophix Handyman Ltd, 14 Adeola Odeku Street, Victoria Island, Lagos." },
];

export function PrivacyPage() {
  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      <section className="bg-white border-b border-[#d8dee3] py-12 px-6 lg:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
            <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
            <span>/</span>
            <span style={{ color: "#0f1b2d" }}>Privacy Policy</span>
          </div>
          <h1 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(26px, 4vw, 40px)", color: "#0f1b2d" }}>Privacy Policy</h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Last updated: 1 July 2026</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-6 py-12">
        <p className="mb-8" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.65 }}>
          Prophix Handyman Ltd ("Prophix", "we", "us") is committed to protecting your privacy. This policy explains how we collect, use, and protect your personal information.
        </p>
        {sections.map(({ title, body }) => (
          <div key={title} className="mb-7">
            <h2 className="mb-2" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 17, color: "#0f1b2d" }}>{title}</h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14.5, color: "#5c6b7a", lineHeight: 1.7 }}>{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
