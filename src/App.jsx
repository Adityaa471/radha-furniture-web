import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  STORAGE_KEY_PRODUCTS,
  STORAGE_KEY_OFFERS,
  DEFAULT_PRODUCTS,
  DEFAULT_OFFERS,
  loadSaved,
  saveToStorage,
} from './data/showroomData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OffersSection from './components/OffersSection';
import ProductsSection from './components/ProductsSection';
import AboutSection from './components/AboutSection';
import SocialSection from './components/SocialSection';
import ContactSection from './components/ContactSection';
import AdminPanel from './components/AdminPanel';
import EnquiryModal from './components/EnquiryModal';

export default function App() {
  const [products, setProducts] = useState(() => loadSaved(STORAGE_KEY_PRODUCTS, DEFAULT_PRODUCTS));
  const [offers, setOffers] = useState(() => loadSaved(STORAGE_KEY_OFFERS, DEFAULT_OFFERS));
  const [viewMode, setViewMode] = useState('store');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [enquiryItem, setEnquiryItem] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    saveToStorage(STORAGE_KEY_PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEY_OFFERS, offers);
  }, [offers]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 3000);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.priceTag.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const activeOffers = useMemo(() => offers.filter((o) => o.active), [offers]);

  const enquiryText = enquiryItem
    ? `Namaste Radha Furniture & AV Electronics (radhafurniturecompany.com), mujhe "${enquiryItem}" ka best price aur details janna hai.`
    : '';

  const handleCopyEnquiry = () => {
    if (!enquiryText) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(enquiryText).then(() => showToast('Message copied! WhatsApp par paste karein.'));
    } else {
      const ta = document.createElement('textarea');
      ta.value = enquiryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Message copied! WhatsApp par paste karein.');
    }
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (viewMode !== 'store') {
      setViewMode('store');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetDefaults = () => {
    setProducts(DEFAULT_PRODUCTS);
    setOffers(DEFAULT_OFFERS);
    showToast('Default showroom data restore ho gaya.');
  };

  return (
    <div className="min-h-screen bg-[#fdfaf6] text-stone-900 font-sans antialiased">
      <Navbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToSection={scrollToSection}
        onOpenEnquiry={setEnquiryItem}
      />

      {viewMode === 'admin' ? (
        <AdminPanel
          products={products}
          setProducts={setProducts}
          offers={offers}
          setOffers={setOffers}
          onResetDefaults={handleResetDefaults}
          showToast={showToast}
        />
      ) : (
        <>
          <HeroSection
            onExplore={() => scrollToSection('products')}
            onEnquire={setEnquiryItem}
          />
          <OffersSection offers={activeOffers} onEnquire={setEnquiryItem} />
          <ProductsSection
            products={filteredProducts}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onEnquire={setEnquiryItem}
          />
          <AboutSection />
          <SocialSection />
          <ContactSection showToast={showToast} />
        </>
      )}

      <footer className="bg-stone-950 text-stone-400 text-xs py-8 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="font-bold text-white text-sm">Radha Furniture Company &amp; AV Electronics</div>
          <div className="mt-1">radhafurniturecompany.com • Kopa Bazar &amp; Sadhpur Market, Saran, Bihar</div>
          <div className="mt-3 text-stone-500">© 2026 Radha Furniture Company &amp; AV Electronics. All rights reserved.</div>
        </div>
      </footer>

      {viewMode === 'store' && (
        <button
          type="button"
          onClick={() => setEnquiryItem('General Showroom Enquiry')}
          aria-label="WhatsApp Enquiry"
          className="fixed bottom-5 right-5 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-xl flex items-center gap-2 transition hover:scale-105"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="hidden sm:inline text-sm font-bold pr-1">WhatsApp Us</span>
        </button>
      )}

      <EnquiryModal
        enquiryItem={enquiryItem}
        onClose={() => setEnquiryItem(null)}
        onCopy={handleCopyEnquiry}
        enquiryText={enquiryText}
      />

      {toastMsg && (
        <div className="fixed bottom-20 right-5 z-50 bg-stone-900 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-xl shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
