import React from 'react';
import { Search, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../data/showroomData';

export default function ProductsSection({
  products,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onEnquire,
}) {
  return (
    <section id="products" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Showroom Catalog</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
            Our Furniture &amp; Electronics Collection
          </h2>
          <p className="text-sm text-stone-600 mt-2">
            Category select karein ya product search karein—har item par seedhe showroom rate ke liye WhatsApp par poochein.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                  activeCategory === cat.id
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bed, sofa, TV, fridge..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-600 font-medium">
              Koi product match nahi hua. Doosra keyword try karein ya seedha WhatsApp par poochein!
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div className="relative bg-stone-100 aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-stone-900/85 text-amber-300 text-xs font-bold px-2.5 py-1 rounded-lg">
                    {p.priceTag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-stone-900">{p.name}</h3>
                    <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">{p.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnquire(p.name)}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Get Best Price on WhatsApp
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
