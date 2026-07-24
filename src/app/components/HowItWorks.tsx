import { useNavigate } from "react-router";

const steps = [
  {
    num: "01",
    title: "Post your job or browse pros",
    desc: "Describe the work and get quotes, or search and hire a verified pro directly — your choice.",
  },
  {
    num: "02",
    title: "Compare, chat, confirm",
    desc: "Review licenses, ratings and past work, message pros directly, then confirm your preferred hire.",
  },
  {
    num: "03",
    title: "Job done, payment secured",
    desc: "Pay securely in-app once the work is confirmed complete, and leave a review for other users.",
  },
];

export function HowItWorks() {
  const navigate = useNavigate();
  return (
    <section className="bg-[#f1eee6] py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-24">
        {/* Section head */}
        <div className="mb-12 lg:mb-14">
          <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 30.6px)", color: "#0f1b2d", lineHeight: 1.15 }}>
            How Prophix works
          </h2>
          <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15.3, color: "#5c6b7a", lineHeight: 1.55 }}>
            Three steps from a broken switchboard to a verified pro on site.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          <button onClick={() => navigate("/post-job")} className="px-6 py-3 rounded-xl text-white hover:bg-[#d91e2e] transition-colors" style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14.5 }}>Post a job</button>
          <button onClick={() => navigate("/how-it-works")} className="px-6 py-3 rounded-xl border hover:bg-white transition-colors" style={{ borderColor: "#0f1b2d", color: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14.5 }}>Learn more</button>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-8">
          {steps.map((step) => (
            <div key={step.num} className="relative">
              {/* Step number - outline style */}
              <div className="mb-4 overflow-hidden">
                <span
                  style={{
                    fontFamily: "Sora, sans-serif",
                    fontWeight: 800,
                    fontSize: 42.8,
                    lineHeight: "42.8px",
                    color: "transparent",
                    WebkitTextStroke: "1.5px #0f1b2d",
                    display: "block",
                    opacity: 0.15,
                  }}
                >
                  {step.num}
                </span>
              </div>
              <h3
                className="mb-3"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 19.4, color: "#0f1b2d", lineHeight: 1.15 }}
              >
                {step.title}
              </h3>
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 14.8, color: "#5c6b7a", lineHeight: 1.55 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
