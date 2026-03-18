import { IndianRupee, Search, SlidersHorizontal } from "lucide-react";

export default function FilterBar({
  searchTerm,
  minPrice,
  maxPrice,
  onSearchChange,
  onMinPriceChange,
  onMaxPriceChange,
  onQuickRange,
}) {
  return (
    <section className="surface-card p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <SlidersHorizontal size={16} />
        <span>Search & Filter</span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:hidden">
        <label className="relative">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search caterers"
            className="soft-input pl-9"
          />
        </label>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="relative">
          <IndianRupee
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(event) => onMinPriceChange(event.target.value)}
            placeholder="Minimum price"
            className="soft-input pl-9"
          />
        </label>

        <label className="relative">
          <IndianRupee
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(event) => onMaxPriceChange(event.target.value)}
            placeholder="Maximum price"
            className="soft-input pl-9"
          />
        </label>

        <select
          className="soft-input"
          onChange={(event) => {
            if (!event.target.value) {
              return;
            }

            const [min, max] = event.target.value.split("-");
            onQuickRange(min, max);
          }}
          defaultValue=""
        >
          <option value="">Quick price range</option>
          <option value="0-600">Budget (up to INR 600)</option>
          <option value="601-900">Standard (INR 601 - 900)</option>
          <option value="901-1500">Premium (INR 901+)</option>
        </select>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Selected range: {minPrice || 0} - {maxPrice || "No max"} INR per plate
      </p>
    </section>
  );
}
