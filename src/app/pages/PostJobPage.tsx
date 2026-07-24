import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronLeft, Check, Upload, X } from "lucide-react";
import { TRADES, NIGERIA_STATES, NIGERIA_STATE_CITIES } from "../data/nigeriaLocations";

type Step = 1 | 2 | 3 | 4;

const URGENCY = ["As soon as possible", "Within 24 hours", "Within a week", "Within a month", "Flexible"];
const BUDGET_RANGES = ["Under ₦20,000", "₦20,000 – ₦50,000", "₦50,000 – ₦100,000", "₦100,000 – ₦250,000", "₦250,000 – ₦500,000", "Over ₦500,000", "Not sure yet"];

export function PostJobPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState({
    trade: "",
    title: "",
    description: "",
    urgency: "As soon as possible",
    state: "",
    city: "",
    address: "",
    budget: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const cities = form.state ? (NIGERIA_STATE_CITIES[form.state] || []) : [];

  const update = (key: keyof typeof form, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const canProceed = () => {
    if (step === 1) return form.trade && form.title && form.description;
    if (step === 2) return form.urgency && form.state && form.city;
    if (step === 3) return form.budget;
    if (step === 4) return form.contactName && form.contactPhone;
    return false;
  };

  const handleNext = () => {
    if (step < 4) setStep((s) => (s + 1) as Step);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const steps = [
    { n: 1, label: "Job details" },
    { n: 2, label: "Location" },
    { n: 3, label: "Budget" },
    { n: 4, label: "Contact" },
  ];

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6" style={{ background: "#faf8f4" }}>
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "#d1fae5" }}>
            <Check size={36} color="#1c8a5e" strokeWidth={2.5} />
          </div>
          <h1 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 28, color: "#0f1b2d" }}>Job posted!</h1>
          <p className="mb-8" style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#5c6b7a", lineHeight: 1.6 }}>
            Your job has been posted successfully. We'll notify you when professionals start sending quotes.
          </p>
          <div className="flex flex-col gap-3">
            <button onClick={() => navigate("/dashboard/customer")}
              className="w-full py-3.5 rounded-xl text-white transition-colors hover:bg-[#d91e2e]"
              style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
              View my jobs
            </button>
            <Link to="/search" className="w-full py-3.5 rounded-xl border flex items-center justify-center no-underline hover:bg-[#f1eee6] transition-colors"
              style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, borderColor: "#0f1b2d", color: "#0f1b2d" }}>
              Browse professionals
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          {step > 1 ? (
            <button onClick={() => setStep((s) => (s - 1) as Step)} className="p-2 rounded-full hover:bg-white transition-colors text-[#0f1b2d]">
              <ChevronLeft size={20} />
            </button>
          ) : (
            <Link to="/" className="p-2 rounded-full hover:bg-white transition-colors text-[#0f1b2d]">
              <ChevronLeft size={20} />
            </Link>
          )}
          <div>
            <h1 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 24, color: "#0f1b2d" }}>Post a job</h1>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#5c6b7a" }}>Step {step} of 4</p>
          </div>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map(({ n, label }) => (
            <div key={n} className="flex items-center gap-2 flex-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: step > n ? "#1c8a5e" : step === n ? "#f12236" : "#f1eee6",
                    color: step >= n ? "#fff" : "#5c6b7a",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    fontSize: 12,
                  }}>
                  {step > n ? <Check size={13} strokeWidth={3} /> : n}
                </div>
                <span className="truncate hidden sm:block" style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: step === n ? "#0f1b2d" : "#5c6b7a", fontWeight: step === n ? 600 : 400 }}>{label}</span>
              </div>
              {n < 4 && <div className="h-px flex-1 mx-2" style={{ background: step > n ? "#1c8a5e" : "#d8dee3" }} />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#d8dee3] p-6 lg:p-8">
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>Tell us about the job</h2>
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-2">Trade required *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TRADES.map((t) => (
                    <button key={t} onClick={() => update("trade", t)}
                      className="px-3 py-2.5 rounded-xl border text-left transition-colors text-sm"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 500,
                        fontSize: 13,
                        borderColor: form.trade === t ? "#f12236" : "#d8dee3",
                        background: form.trade === t ? "#fff9f9" : "#fff",
                        color: form.trade === t ? "#f12236" : "#0f1b2d",
                      }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Job title *</label>
                <input type="text" value={form.title} onChange={(e) => update("title", e.target.value)}
                  placeholder="e.g. Fix electrical fault in living room"
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }} />
              </div>
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Job description *</label>
                <textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={5}
                  placeholder="Describe what needs to be done, include any relevant details about the issue, size, materials needed, etc."
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] resize-none transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }} />
              </div>
              <div className="border-2 border-dashed rounded-xl p-6 flex flex-col items-center gap-2 cursor-pointer hover:border-[#f12236] transition-colors" style={{ borderColor: "#d8dee3" }}>
                <Upload size={24} className="text-[#5c6b7a]" />
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13.5, color: "#0f1b2d" }}>Attach photos (optional)</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>JPG, PNG up to 10MB each</p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5">
              <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>Where is the job?</h2>
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-2">When do you need it done? *</label>
                <div className="flex flex-col gap-2">
                  {URGENCY.map((u) => (
                    <button key={u} onClick={() => update("urgency", u)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-colors"
                      style={{ borderColor: form.urgency === u ? "#f12236" : "#d8dee3", background: form.urgency === u ? "#fff9f9" : "#fff" }}>
                      <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                        style={{ borderColor: form.urgency === u ? "#f12236" : "#d8dee3" }}>
                        {form.urgency === u && <div className="w-2 h-2 rounded-full bg-[#f12236]" />}
                      </div>
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14, color: "#0f1b2d" }}>{u}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">State *</label>
                <select value={form.state} onChange={(e) => { update("state", e.target.value); update("city", ""); }}
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: form.state ? "#0f1b2d" : "#5c6b7a", borderColor: "#d8dee3" }}>
                  <option value="">Select state</option>
                  {NIGERIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              {form.state && (
                <div>
                  <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">City / Area *</label>
                  <select value={form.city} onChange={(e) => update("city", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: form.city ? "#0f1b2d" : "#5c6b7a", borderColor: "#d8dee3" }}>
                    <option value="">Select city</option>
                    {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">Street address (optional)</label>
                <input type="text" value={form.address} onChange={(e) => update("address", e.target.value)}
                  placeholder="e.g. 15 Awolowo Road"
                  className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-5">
              <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>What's your budget?</h2>
              <div className="flex flex-col gap-2">
                {BUDGET_RANGES.map((b) => (
                  <button key={b} onClick={() => update("budget", b)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-colors"
                    style={{ borderColor: form.budget === b ? "#f12236" : "#d8dee3", background: form.budget === b ? "#fff9f9" : "#fff" }}>
                    <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                      style={{ borderColor: form.budget === b ? "#f12236" : "#d8dee3" }}>
                      {form.budget === b && <div className="w-2 h-2 rounded-full bg-[#f12236]" />}
                    </div>
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 14, color: "#0f1b2d" }}>{b}</span>
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-xl" style={{ background: "#f1eee6" }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#5c6b7a", lineHeight: 1.5 }}>
                  Your budget is a guide for professionals. They'll send their exact quotes after reviewing your job.
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-5">
              <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>Contact details</h2>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Professionals will use these to reach you about the job.</p>
              {[
                { label: "Full name *", id: "contactName", type: "text", placeholder: "Chidi Okonkwo", key: "contactName" },
                { label: "Phone number *", id: "contactPhone", type: "tel", placeholder: "+234 800 000 0000", key: "contactPhone" },
                { label: "Email address", id: "contactEmail", type: "email", placeholder: "you@example.com", key: "contactEmail" },
              ].map((f) => (
                <div key={f.id}>
                  <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-1.5">{f.label}</label>
                  <input type={f.type} value={form[f.key as keyof typeof form]} onChange={(e) => update(f.key as keyof typeof form, e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full px-4 py-3 rounded-xl border outline-none focus:border-[#f12236] transition-colors"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d", borderColor: "#d8dee3" }} />
                </div>
              ))}

              {/* Summary */}
              <div className="border rounded-xl p-4" style={{ borderColor: "#d8dee3", background: "#f9f8f5" }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 13, color: "#0f1b2d" }} className="mb-2">Job summary</p>
                {[
                  { label: "Trade", val: form.trade },
                  { label: "Title", val: form.title },
                  { label: "Location", val: `${form.city}, ${form.state}` },
                  { label: "Urgency", val: form.urgency },
                  { label: "Budget", val: form.budget },
                ].map(({ label, val }) => (
                  <div key={label} className="flex gap-2 text-sm mb-1">
                    <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12.5, color: "#5c6b7a", width: 70, flexShrink: 0 }}>{label}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#0f1b2d" }}>{val || "—"}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <button onClick={() => setStep((s) => (s - 1) as Step)}
                className="px-6 py-3.5 rounded-xl border hover:bg-[#f1eee6] transition-colors"
                style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 14, borderColor: "#d8dee3", color: "#0f1b2d" }}>
                Back
              </button>
            )}
            {step < 4 ? (
              <button onClick={handleNext} disabled={!canProceed()}
                className="flex-1 py-3.5 rounded-xl text-white transition-colors"
                style={{ background: canProceed() ? "#f12236" : "#f18090", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                Continue
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={loading || !canProceed()}
                className="flex-1 py-3.5 rounded-xl text-white transition-colors"
                style={{ background: canProceed() && !loading ? "#f12236" : "#f18090", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
                {loading ? "Posting job…" : "Post job"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
