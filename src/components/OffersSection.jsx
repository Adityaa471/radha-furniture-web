import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function OffersSection({ offers, onEnquire }) {
  return (
    <section id="offers" className="py-12 bg-amber-50/70 border-y border-amber-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Special Showroom Deals</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">Existing Offers &amp; Wedding Packages</h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md">
            Shaadi-vivah aur naye ghar ke liye sabse kam daam me complete combos aur asaan kist (EMI) ki suvidha.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, idx) => {
            const badgeClass =
              offer.tagColor === 'blue'
                ? 'bg-blue-100 text-blue-800'
                : offer.tagColor === 'emerald'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-500 text-stone-950';

            return (
              <div
                key={offer.id}
                className={`bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between ${
                  idx === 0 ? 'border-2 border-amber-400' : 'border border-stone-200'
                }`}
              >
                <div>
                  <div className={`inline-block text-xs font-bold px-2.5 py-1 rounded-md mb-3 ${badgeClass}`}>
                    {offer.tag}
                  </div>
                  <h3 className="text-xl font-extrabold text-stone-900">{offer.title}</h3>
                  <p className="text-sm text-stone-600 mt-2">{offer.description}</p>
                  {offer.highlights && offer.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-xs text-stone-700 font-medium">
                      {offer.highlights.map((hl, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onEnquire(offer.title)}
                  className={`mt-5 w-full font-semibold py-2.5 rounded-xl text-sm transition ${
                    idx === 0
                      ? 'bg-amber-600 hover:bg-amber-700 text-white'
                      : 'bg-stone-900 hover:bg-stone-800 text-white'
                  }`}
                >
                  Get Offer Details
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
