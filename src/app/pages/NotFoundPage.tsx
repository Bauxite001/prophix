import { Link } from "react-router";
import { ArrowLeft, Search } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center" style={{ background: "#faf8f4" }}>
      <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6" style={{ background: "#f1eee6" }}>
        <span style={{ fontSize: 44 }}>🔧</span>
      </div>
      <div className="mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 500, fontSize: 12, color: "#f12236", letterSpacing: "0.72px", textTransform: "uppercase" }}>
        Error 404
      </div>
      <h1 className="mb-3" style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(28px, 5vw, 48px)", color: "#0f1b2d" }}>
        Page not found
      </h1>
      <p className="mb-8 max-w-md mx-auto" style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#5c6b7a", lineHeight: 1.6 }}>
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-white no-underline hover:bg-[#d91e2e] transition-colors"
          style={{ background: "#f12236", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
          <ArrowLeft size={16} /> Back to home
        </Link>
        <Link to="/search" className="flex items-center gap-2 px-7 py-3.5 rounded-xl border no-underline hover:bg-[#f1eee6] transition-colors"
          style={{ borderColor: "#0f1b2d", color: "#0f1b2d", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15 }}>
          <Search size={16} /> Find professionals
        </Link>
      </div>
    </div>
  );
}
