import { X } from "lucide-react";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CatererModal({ caterer, onClose }) {
  if (!caterer) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="surface-card w-full max-w-lg p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900">{caterer.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{caterer.location}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
            aria-label="Close details"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm text-slate-700">
          <p>
            <span className="font-semibold">Price per plate:</span> {formatCurrency(caterer.pricePerPlate)}
          </p>
          <p>
            <span className="font-semibold">Rating:</span> {caterer.rating.toFixed(1)} / 5
          </p>
          <div>
            <p className="font-semibold">Available cuisines:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {caterer.cuisines.map((cuisine) => (
                <span
                  key={`${caterer.id}-modal-${cuisine}`}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium"
                >
                  {cuisine}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
