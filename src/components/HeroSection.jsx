import React from 'react';
import { Award, LayoutGrid, PhoneCall } from 'lucide-react';
import { PRESET_IMAGES } from '../data/showroomData';

export default function HeroSection({ onExplore, onEnquire }) {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold border border-amber-200">
              <Award className="w-3.5 h-3.5 text-amber-700" />
              25+ Years Experience • Direct Wholesale Showroom
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 leading-tight tracking-tight">
              Sasta Bhi aur Accha Bhi — <span className="text-amber-700">Furniture &amp; AV Electronics</span>
            </h1>
            <p className="text-stone-600 text-sm sm:text-lg leading-relaxed">
              Kopa Bazar, Saran ka sabse bharosemand showroom jahan aapko milta hai{' '}
              <strong>Solid Wooden &amp; Modular Furniture</strong>,{' '}
              <strong>Branded Home Electronics</strong>, aur{' '}
              <strong>Wedding Combo Packages</strong> seedhe wholesaler rate par.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#3b2314] to-[#78472a] text-white font-semibold px-5 py-3 rounded-xl shadow-md hover:opacity-95 transition text-sm sm:text-base"
              >
                <LayoutGrid className="w-4 h-4" />
                Explore All Products
              </button>
              <button
                type="button"
                onClick={() => onEnquire('Showroom Price List & Offers')}
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-900 font-semibold px-5 py-3 rounded-xl border border-stone-300 shadow-sm transition text-sm sm:text-base"
              >
                <PhoneCall className="w-4 h-4 text-emerald-600" />
                Ask Price on WhatsApp
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-stone-200">
              <div className="bg-white p-3 rounded-xl border border-stone-200/80 shadow-sm">
                <div className="text-lg font-extrabold text-amber-800">25+ Yrs</div>
                <div className="text-xs text-stone-500">Showroom Legacy</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200/80 shadow-sm">
                <div className="text-lg font-extrabold text-amber-800">60,000+</div>
                <div className="text-xs text-stone-500">Happy Customers</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200/80 shadow-sm">
                <div className="text-lg font-extrabold text-emerald-700">300 KM</div>
                <div className="text-xs text-stone-500">Free Home Delivery</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200/80 shadow-sm">
                <div className="text-lg font-extrabold text-blue-700">Easy EMI</div>
                <div className="text-xs text-stone-500">Loan Facility</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-stone-200 bg-stone-100">
              <img
                src={PRESET_IMAGES.hero}
                alt="Radha Furniture Company & AV Electronics Showroom"
                className="w-full h-auto object-cover aspect-video"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-stone-900/85 backdrop-blur text-white p-3.5 rounded-xl flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] text-amber-300 font-semibold uppercase tracking-wider">Main Showroom • Kopa Bazar</div>
                  <div className="text-xs sm:text-sm font-medium truncate">Near Durga Mandir, Chhapra–Siwan Main Road</div>
                </div>
                <a
                  href="https://maps.google.com/maps?cid=2858224300327609397"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold px-3 py-2 rounded-lg transition"
                >
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
