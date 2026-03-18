import Link from "next/link";
import { ArrowRight, Building2, IndianRupee, MapPin, Sparkles, Star } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-grid-fade pb-14">
      <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-extrabold text-white">
              C
            </span>
            <span className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              CaterersNearMe
            </span>
          </div>

          <Link
            href="/caterers"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:text-brand-700"
          >
            Browse Marketplace
            <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 pt-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="surface-card lg:col-span-7 p-7 sm:p-10">
          <p className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            <Sparkles size={13} />
            Catering Search Platform
          </p>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Find trusted caterers for events that actually impress.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Compare pricing, review cuisines, and shortlist top-rated teams across cities in one
            clean professional dashboard.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/caterers"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Explore Caterers
              <ArrowRight size={16} />
            </Link>
            <span className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600">
              Built for weddings, corporate, and private events
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-2xl font-extrabold text-slate-900">500+</p>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Events served</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-2xl font-extrabold text-slate-900">4.7/5</p>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Average rating</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-2xl font-extrabold text-slate-900">20+ Cities</p>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Service network</p>
            </div>
          </div>
        </div>

        <div className="surface-card lg:col-span-5 p-6 sm:p-7">
          <p className="text-sm font-semibold text-slate-700">Live Marketplace Preview</p>
          <div className="mt-4 space-y-3">
            {[1, 2, 3].map((item) => (
              <article
                key={item}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900">Royal Feast Catering</h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    4.8
                  </span>
                </div>

                <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
                  <MapPin size={12} />
                  New Delhi
                </p>

                <p className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
                  <IndianRupee size={13} />
                  850 / plate
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-6 grid w-full max-w-6xl grid-cols-1 gap-4 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <article className="surface-card p-5">
          <div className="inline-flex rounded-lg bg-brand-50 p-2 text-brand-700">
            <Building2 size={18} />
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-900">Verified caterers</h3>
          <p className="mt-1 text-sm text-slate-600">
            Curated service providers with quality-focused menus and professional event execution.
          </p>
        </article>

        <article className="surface-card p-5">
          <div className="inline-flex rounded-lg bg-brand-50 p-2 text-brand-700">
            <IndianRupee size={18} />
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-900">Transparent pricing</h3>
          <p className="mt-1 text-sm text-slate-600">
            Compare per-plate cost quickly and match options to your target event budget.
          </p>
        </article>

        <article className="surface-card p-5">
          <div className="inline-flex rounded-lg bg-brand-50 p-2 text-brand-700">
            <Star size={18} />
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-900">Quality-first shortlisting</h3>
          <p className="mt-1 text-sm text-slate-600">
            Use cuisine mix, location, and ratings to shortlist the most suitable teams in minutes.
          </p>
        </article>
      </section>
    </main>
  );
}
