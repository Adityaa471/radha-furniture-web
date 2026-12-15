import React from 'react';
import { MapPin, Clock, Star, ShieldCheck, ArrowLeft, MessageCircle, Menu, X } from 'lucide-react';
import { PRESET_IMAGES } from '../data/showroomData';

export default function Navbar({
  viewMode,
  setViewMode,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToSection,
  onOpenEnquiry,
}) {
  return (
    <>
      <div className="bg-stone-900 text-amber-100 text-xs py-2 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              Chhapra–Siwan Road, Kopa Bazar, Saran
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              9:00 AM – 7:00 PM Daily
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-amber-300 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              4.2★ Rated
            </span>
            <a href="tel:+919942396511" className="font-semibold hover:text-white underline underline-offset-2">
              +91 99423 96511
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2.5 text-left shrink-0"
            >
              <img
                src={PRESET_IMAGES.logo}
                alt="Radha Furniture Logo"
                className="w-10 h-10 rounded-xl object-contain border border-stone-200 bg-white p-0.5"
              />
              <div className="leading-tight">
                <div className="font-extrabold text-stone-900 text-sm sm:text-base tracking-tight">
                  Radha Furniture
                </div>
                <div className="text-[11px] font-medium text-amber-700">
                  radhafurniturecompany.com
                </div>
              </div>
            </button>

            {viewMode === 'store' && (
              <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700">
                <button type="button" onClick={() => scrollToSection('home')} className="hover:text-amber-700 transition">Home</button>
                <button type="button" onClick={() => scrollToSection('offers')} className="hover:text-amber-700 transition">Offers</button>
                <button type="button" onClick={() => scrollToSection('products')} className="hover:text-amber-700 transition">Products</button>
                <button type="button" onClick={() => scrollToSection('about')} className="hover:text-amber-700 transition">About</button>
                <button type="button" onClick={() => scrollToSection('social')} className="hover:text-amber-700 transition">Social</button>
                <button type="button" onClick={() => scrollToSection('contact')} className="hover:text-amber-700 transition">Contact</button>
              </nav>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setViewMode(viewMode === 'store' ? 'admin' : 'store');
                  setMobileMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 py-2 rounded-lg border transition ${
                  viewMode === 'admin'
                    ? 'bg-amber-700 text-white border-amber-700'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-800 border-stone-300'
                }`}
              >
                {viewMode === 'admin' ? (
                  <>
                    <ArrowLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">View Website</span>
                    <span className="sm:hidden">Site</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-amber-700" />
                    <span>Admin</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Showroom Products & Offers')}
                className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>

              {viewMode === 'store' && (
                <button
                  type="button"
                  aria-label="Toggle Menu"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              )}
            </div>
          </div>

          {viewMode === 'store' && mobileMenuOpen && (
            <div className="lg:hidden pb-4 pt-2 border-t border-stone-100 grid grid-cols-2 gap-1.5 text-sm font-medium">
              <button type="button" onClick={() => scrollToSection('home')} className="text-left px-3 py-2 rounded-lg hover:bg-amber-50">Home</button>
              <button type="button" onClick={() => scrollToSection('offers')} className="text-left px-3 py-2 rounded-lg hover:bg-amber-50">Offers</button>
              <button type="button" onClick={() => scrollToSection('products')} className="text-left px-3 py-2 rounded-lg hover:bg-amber-50">All Products</button>
              <button type="button" onClick={() => scrollToSection('about')} className="text-left px-3 py-2 rounded-lg hover:bg-amber-50">About Us</button>
              <button type="button" onClick={() => scrollToSection('social')} className="text-left px-3 py-2 rounded-lg hover:bg-amber-50">Social &amp; Videos</button>
              <button type="button" onClick={() => scrollToSection('contact')} className="text-left px-3 py-2 rounded-lg hover:bg-amber-50">Contact &amp; Map</button>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
