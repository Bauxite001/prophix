import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router";
import { Search, MapPin, ChevronDown, Star, Filter, X, SlidersHorizontal } from "lucide-react";
import { MOCK_PROS } from "../data/mockData";
import { NIGERIA_STATES, NIGERIA_STATE_CITIES, TRADES } from "../data/nigeriaLocations";

const SORT_OPTIONS = ["Best match", "Highest rated", "Most jobs", "Lowest rate", "Highest rate"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={12} className={i <= Math.floor(rating) ? "text-[#f59e0b] fill-[#f59e0b]" : "text-[#d8dee3] fill-[#d8dee3]"} />
      ))}
    </div>
  );
}

function FilterPanel({ onClose, filters, setFilters }: {
  onClose?: () => void;
  filters: { state: string; trade: string; minRating: number; verified: boolean; available: boolean };
  setFilters: (f: typeof filters) => void;
}) {
  const [local, setLocal] = useState({ ...filters });

  return (
    <div className="bg-white rounded-2xl border border-[#d8dee3] p-6 sticky top-28">
      <div className="flex items-center justify-between mb-6">
        <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16, color: "#0f1b2d" }}>Filters</h3>
        {onClose && <button onClick={onClose} className="text-[#5c6b7a] hover:text-[#0f1b2d]"><X size={18} /></button>}
      </div>

      <div className="flex flex-col gap-6">
        {/* State */}
        <div>
          <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-2">State</label>
          <select value={local.state} onChange={(e) => setLocal({ ...local, state: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border outline-none focus:border-[#f12236]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, borderColor: "#d8dee3" }}>
            <option value="">All states</option>
            {NIGERIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Trade */}
        <div>
          <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-2">Trade</label>
          <select value={local.trade} onChange={(e) => setLocal({ ...local, trade: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border outline-none focus:border-[#f12236]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, borderColor: "#d8dee3" }}>
            <option value="">All trades</option>
            {TRADES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Min rating */}
        <div>
          <label style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }} className="block mb-2">
            Minimum rating: {local.minRating > 0 ? `${local.minRating}+` : "Any"}
          </label>
          <div className="flex gap-2">
            {[0, 3, 4, 4.5].map((r) => (
              <button key={r} onClick={() => setLocal({ ...local, minRating: r })}
                className="px-3 py-1.5 rounded-full border text-sm transition-colors"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 500,
                  fontSize: 12,
                  borderColor: local.minRating === r ? "#f12236" : "#d8dee3",
                  background: local.minRating === r ? "#fff9f9" : "#fff",
                  color: local.minRating === r ? "#f12236" : "#5c6b7a",
                }}>
                {r === 0 ? "Any" : `${r}+`}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-3">
          {[
            { key: "verified", label: "Verified only" },
            { key: "available", label: "Available now" },
          ].map(({ key, label }) => (
            <div key={key} className="flex items-center justify-between">
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#0f1b2d" }}>{label}</span>
              <button
                onClick={() => setLocal({ ...local, [key]: !local[key as keyof typeof local] })}
                className="w-10 h-6 rounded-full transition-colors relative"
                style={{ background: local[key as keyof typeof local] ? "#f12236" : "#d8dee3" }}>
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 transition-all"
                  style={{ left: local[key as keyof typeof local] ? "22px" : "4px", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2 pt-2">
          <button onClick={() => setLocal({ state: "", trade: "", minRating: 0, verified: false, available: false })}
            className="flex-1 py-2.5 rounded-xl border transition-colors hover:bg-[#f1eee6]"
            style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#5c6b7a", borderColor: "#d8dee3" }}>
            Clear
          </button>
          <button onClick={() => { setFilters(local); onClose?.(); }}
            className="flex-1 py-2.5 rounded-xl text-white transition-colors hover:bg-[#d91e2e]"
            style={{ background: "#f12236", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13 }}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [sort, setSort] = useState("Best match");
  const [sortOpen, setSortOpen] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    state: searchParams.get("state") || "",
    trade: searchParams.get("trade") || "",
    minRating: 0,
    verified: false,
    available: false,
  });

  const results = useMemo(() => {
    let list = [...MOCK_PROS];
    if (filters.state) list = list.filter((p) => p.state === filters.state);
    if (filters.trade) list = list.filter((p) => p.trade.toLowerCase().includes(filters.trade.toLowerCase()));
    if (query) list = list.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.trade.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase())
    );
    if (filters.minRating > 0) list = list.filter((p) => p.rating >= filters.minRating);
    if (filters.verified) list = list.filter((p) => p.verified);
    if (filters.available) list = list.filter((p) => p.available);
    if (sort === "Highest rated") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "Most jobs") list.sort((a, b) => b.jobs - a.jobs);
    else if (sort === "Lowest rate") list.sort((a, b) => a.hourlyRate - b.hourlyRate);
    else if (sort === "Highest rate") list.sort((a, b) => b.hourlyRate - a.hourlyRate);
    return list;
  }, [filters, query, sort]);

  return (
    <div style={{ background: "#faf8f4", minHeight: "100vh" }}>
      {/* Search bar */}
      <div className="bg-white border-b border-[#d8dee3] px-6 lg:px-20 py-5">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex gap-3 flex-wrap">
            <div className="flex-1 flex items-center gap-3 bg-[#f1eee6] rounded-full px-5 py-3 min-w-[200px]">
              <Search size={16} className="text-[#5c6b7a] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search electricians, plumbers, tilers…"
                className="bg-transparent outline-none flex-1"
                style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f1b2d" }}
                onKeyDown={(e) => e.key === "Enter" && setSearchParams({ q: query })}
              />
            </div>
            <select
              value={filters.state}
              onChange={(e) => setFilters({ ...filters, state: e.target.value })}
              className="px-4 py-3 rounded-full border bg-white outline-none"
              style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: filters.state ? "#0f1b2d" : "#5c6b7a", borderColor: "#d8dee3" }}>
              <option value="">All states</option>
              {NIGERIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="flex items-center gap-2 px-5 py-3 rounded-full border lg:hidden"
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, borderColor: "#d8dee3", background: "#fff", color: "#0f1b2d" }}>
              <Filter size={15} /> Filters
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-5 text-sm" style={{ fontFamily: "Inter, sans-serif", color: "#5c6b7a" }}>
          <Link to="/" className="hover:text-[#f12236] no-underline" style={{ color: "#5c6b7a" }}>Home</Link>
          <span>/</span>
          <span style={{ color: "#0f1b2d" }}>Search results</span>
        </div>

        <div className="flex gap-8">
          {/* Desktop filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <FilterPanel filters={filters} setFilters={setFilters} />
          </aside>

          {/* Results */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: "#0f1b2d" }}>
                {results.length} professional{results.length !== 1 ? "s" : ""} found
                {filters.state && ` in ${filters.state}`}
                {filters.trade && ` · ${filters.trade}`}
              </p>
              <div className="relative">
                <button onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border bg-white"
                  style={{ fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 13.5, borderColor: "#d8dee3", color: "#0f1b2d" }}>
                  <SlidersHorizontal size={15} /> Sort: {sort}
                  <ChevronDown size={14} className={`transition-transform ${sortOpen ? "rotate-180" : ""}`} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-2 bg-white border border-[#d8dee3] rounded-xl shadow-xl py-2 min-w-[180px] z-10">
                    {SORT_OPTIONS.map((s) => (
                      <button key={s} onClick={() => { setSort(s); setSortOpen(false); }}
                        className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#f1eee6] transition-colors"
                        style={{ fontFamily: "Inter, sans-serif", fontWeight: sort === s ? 600 : 400, color: sort === s ? "#f12236" : "#0f1b2d" }}>
                        {s}
                      </button>
                    ))}
                  </div>
                )}
                {sortOpen && <div className="fixed inset-0 z-0" onClick={() => setSortOpen(false)} />}
              </div>
            </div>

            {results.length === 0 ? (
              <div className="flex flex-col items-center py-20 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 20, color: "#0f1b2d" }}>No professionals found</h3>
                <p className="mt-2 mb-6" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#5c6b7a" }}>Try adjusting your filters or search terms.</p>
                <button onClick={() => setFilters({ state: "", trade: "", minRating: 0, verified: false, available: false })}
                  className="px-6 py-3 rounded-xl border hover:bg-[#f1eee6] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, borderColor: "#d8dee3", color: "#0f1b2d" }}>
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {results.map((pro) => (
                  <Link key={pro.id} to={`/pro/${pro.id}`} className="no-underline block">
                    <div className="bg-white rounded-2xl border border-[#d8dee3] overflow-hidden hover:shadow-lg hover:border-[#f12236] transition-all duration-200 cursor-pointer">
                      <div className="relative h-52 bg-gradient-to-br from-[#dce3ea] to-[#b9c4cf]">
                        <img src={pro.img} alt={pro.name} className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3">
                          {pro.verified && (
                            <span className="bg-white rounded-full px-2.5 py-1" style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 11.5, color: "#1c8a5e" }}>Verified</span>
                          )}
                        </div>
                        {!pro.available && (
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <span className="bg-white/90 rounded-full px-3 py-1" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#0f1b2d" }}>Unavailable</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <p style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 12, color: "#f12236", letterSpacing: "0.4px", textTransform: "uppercase" }} className="mb-1">{pro.trade}</p>
                        <h4 style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 16.5, color: "#0f1b2d", lineHeight: 1.2 }} className="mb-2">{pro.name}</h4>
                        <div className="flex items-center gap-2 mb-2">
                          <StarRating rating={pro.rating} />
                          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13, color: "#0f1b2d" }}>{pro.rating}</span>
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>({pro.reviews} reviews)</span>
                        </div>
                        <div className="flex items-center gap-1 mb-3">
                          <MapPin size={12} className="text-[#5c6b7a]" />
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: "#5c6b7a" }}>{pro.location}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13.5, color: "#0f1b2d" }}>
                            ₦{pro.hourlyRate.toLocaleString()}<span className="font-normal text-[#5c6b7a]">/hr</span>
                          </span>
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#5c6b7a" }}>{pro.jobs} jobs done</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex items-end lg:hidden" onClick={() => setShowMobileFilters(false)}>
          <div className="w-full bg-white rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <FilterPanel filters={filters} setFilters={setFilters} onClose={() => setShowMobileFilters(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
