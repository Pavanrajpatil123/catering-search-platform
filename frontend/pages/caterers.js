import { useEffect, useMemo, useState } from "react";
import api from "../lib/api";
import Navbar from "../components/Navbar";
import FilterBar from "../components/FilterBar";
import CatererCard from "../components/CatererCard";
import CatererModal from "../components/CatererModal";
import { EmptyState, ErrorState, LoadingSkeleton } from "../components/StatusStates";

export default function CaterersPage() {
  const [caterers, setCaterers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCaterer, setSelectedCaterer] = useState(null);

  useEffect(() => {
    async function fetchCaterers() {
      try {
        setLoading(true);
        const response = await api.get("/caterers");
        setCaterers(response.data?.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load caterers.");
      } finally {
        setLoading(false);
      }
    }

    fetchCaterers();
  }, []);

  const filteredCaterers = useMemo(() => {
    return caterers.filter((caterer) => {
      const matchesName = caterer.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMin = minPrice === "" || caterer.pricePerPlate >= Number(minPrice);
      const matchesMax = maxPrice === "" || caterer.pricePerPlate <= Number(maxPrice);
      return matchesName && matchesMin && matchesMax;
    });
  }, [caterers, searchTerm, minPrice, maxPrice]);

  function handleQuickRange(nextMin, nextMax) {
    setMinPrice(nextMin);
    setMaxPrice(nextMax);
  }

  return (
    <div className="min-h-screen bg-grid-fade">
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <main className="mx-auto w-full max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
        <section className="surface-card p-6 sm:p-8">
          <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            Handpicked Catering Services
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Discover the perfect caterer for your next event.
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Explore premium and budget-friendly options, compare prices, and shortlist caterers
            by cuisine, location, and ratings in a modern dashboard experience.
          </p>
        </section>

        <div className="mt-5">
          <FilterBar
            searchTerm={searchTerm}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onSearchChange={setSearchTerm}
            onMinPriceChange={setMinPrice}
            onMaxPriceChange={setMaxPrice}
            onQuickRange={handleQuickRange}
          />
        </div>

        <section className="mt-6">
          {loading && <LoadingSkeleton />}
          {!loading && error && <ErrorState message={error} />}
          {!loading && !error && filteredCaterers.length === 0 && <EmptyState />}

          {!loading && !error && filteredCaterers.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredCaterers.map((caterer) => (
                <CatererCard
                  key={caterer.id}
                  caterer={caterer}
                  onViewDetails={(item) => setSelectedCaterer(item)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <CatererModal caterer={selectedCaterer} onClose={() => setSelectedCaterer(null)} />
    </div>
  );
}
