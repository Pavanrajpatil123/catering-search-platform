import { MapPin, Star } from "lucide-react";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={
            star <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-slate-300"
          }
        />
      ))}
    </div>
  );
}

export default function CatererCard({ caterer, onViewDetails }) {
  return (
    <article className="group surface-card flex h-full flex-col p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-extrabold tracking-tight text-slate-900">{caterer.name}</h3>
        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
          {caterer.rating.toFixed(1)}
        </span>
      </div>

      <div className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
        <MapPin size={15} />
        <span>{caterer.location}</span>
      </div>

      <p className="mt-4 text-2xl font-extrabold text-brand-600">{formatCurrency(caterer.pricePerPlate)}</p>
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Per plate</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {caterer.cuisines.map((cuisine) => (
          <span
            key={`${caterer.id}-${cuisine}`}
            className="rounded-full border border-brand-100 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700"
          >
            {cuisine}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <Stars rating={caterer.rating} />
        <button
          type="button"
          onClick={() => onViewDetails(caterer)}
          className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:bg-slate-800"
        >
          View Details
        </button>
      </div>
    </article>
  );
}
