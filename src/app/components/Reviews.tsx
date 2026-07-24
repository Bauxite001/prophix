import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    initials: "FO",
    name: "Funke O.",
    context: "Electrical · Ikeja",
    quote:
      "Fixed our office rewiring in a day and explained every step. Having the license verified upfront made the decision easy.",
    rating: 5,
  },
  {
    id: 2,
    initials: "DA",
    name: "David A.",
    context: "Plumbing · Lekki",
    quote:
      "Posted a job for a leaking pipe and had three quotes within the hour. Payment through the app felt secure the whole way.",
    rating: 5,
  },
  {
    id: 3,
    initials: "CN",
    name: "Chuka N.",
    context: "Construction · Ajah",
    quote:
      "Good for our site's masonry work — could see verified past projects before we hired, which mattered for a commercial job.",
    rating: 4,
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 mb-5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={15} className={i <= rating ? "text-[#f59e0b] fill-[#f59e0b]" : "text-[#d8dee3] fill-[#d8dee3]"} />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="py-16 lg:py-24 px-6 lg:px-20 max-w-[1440px] mx-auto">
      {/* Section head */}
      <div className="mb-12">
        <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 32px)", color: "#0f1b2d", lineHeight: 1.15 }}>
          What customers are saying
        </h2>
        <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 16.2, color: "#5c6b7a" }}>
          Real reviews from completed jobs on Prophix.
        </p>
      </div>

      {/* Review cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white border border-[#d8dee3] rounded-2xl px-7 pt-10 pb-7 hover:shadow-lg transition-shadow duration-200"
          >
            <Stars rating={review.rating} />
            <p
              className="mb-6"
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 15.7, color: "#1e2d45", lineHeight: 1.55 }}
            >
              "{review.quote}"
            </p>
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center rounded-full shrink-0"
                style={{ width: 41, height: 41, background: "#f1eee6" }}
              >
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14, color: "#0f1b2d" }}>
                  {review.initials}
                </span>
              </div>
              <div>
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 14.6, color: "#0f1b2d" }}>
                  {review.name}
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 400, fontSize: 13, color: "#5c6b7a" }}>
                  {review.context}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
