import React from 'react';
import { Paintbrush, Wallet } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">About Our Company</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              Radha Furniture Company &amp; AV Electronics
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              <strong>25+ saal ke anubhav</strong> aur <strong>60,000+ santusht grahakon</strong> ke saath, Radha Furniture Company Bihar ki trusted budget-friendly wooden &amp; modular furniture factory aur showroom chain hai. Hum wooden beds, designer sofas, office furniture, aur branded AV electronics ek hi chhat ke neeche wholesale daam par uplabdh karate hain.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="font-bold text-stone-900 text-sm">Branch 1: Kopa Bazar (Main)</div>
                <div className="text-xs text-stone-600 mt-1">Near Durga Mandir / Hanuman Mandir, Chhapra–Siwan Main Road, Saran - 841214</div>
              </div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="font-bold text-stone-900 text-sm">Branch 2: Sadhpur Market</div>
                <div className="text-xs text-stone-600 mt-1">Sadhpur Market Showroom, Saran District, Bihar</div>
              </div>
            </div>
          </div>

          <div className="bg-stone-50 rounded-2xl p-6 sm:p-8 border border-stone-200 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-stone-900">Customer Reviews</div>
                <div className="text-xs text-stone-500">Verified local feedback</div>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 font-extrabold text-sm">
                4.2 ★ (Google)
              </div>
            </div>
            <blockquote className="p-4 bg-white rounded-xl border border-stone-200 text-sm text-stone-700">
              &ldquo;All types of furniture are available. Extremely Good Products and service facilities.&rdquo;
              <footer className="mt-2 text-xs font-semibold text-stone-500">— Google Maps Customer Review</footer>
            </blockquote>
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-stone-700">
              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-stone-200">
                <Paintbrush className="w-4 h-4 text-amber-700 shrink-0" /> Custom Color &amp; Size
              </div>
              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-stone-200">
                <Wallet className="w-4 h-4 text-emerald-700 shrink-0" /> Cash, UPI &amp; EMI
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
