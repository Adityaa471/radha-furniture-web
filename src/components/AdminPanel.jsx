import React, { useState } from 'react';
import { Package, Tag, RotateCcw, Plus, Edit3, Trash2, Upload } from 'lucide-react';
import { PRESET_IMAGES } from '../data/showroomData';

export default function AdminPanel({
  products,
  setProducts,
  offers,
  setOffers,
  onResetDefaults,
  showToast,
}) {
  const [adminTab, setAdminTab] = useState('products');
  const [editingProductId, setEditingProductId] = useState(null);
  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState('bedroom');
  const [pPriceTag, setPPriceTag] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pImageKey, setPImageKey] = useState('bed');
  const [pCustomImg, setPCustomImg] = useState('');

  const [oTitle, setOTitle] = useState('');
  const [oTag, setOTag] = useState('NEW OFFER');
  const [oTagColor, setOTagColor] = useState('amber');
  const [oDesc, setODesc] = useState('');
  const [oHighlight1, setOHighlight1] = useState('Factory Direct Wholesale Rate');
  const [oHighlight2, setOHighlight2] = useState('300 KM Free Home Delivery');

  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPCustomImg(reader.result);
        showToast('Photo preview ready!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!pName.trim() || !pDesc.trim()) return;
    const chosenImg = pCustomImg.trim() || PRESET_IMAGES[pImageKey] || PRESET_IMAGES.bed;
    if (editingProductId) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProductId
            ? {
                ...item,
                name: pName.trim(),
                category: pCategory,
                priceTag: pPriceTag.trim() || 'Wholesale Price',
                description: pDesc.trim(),
                image: chosenImg,
              }
            : item
        )
      );
      showToast('Product updated!');
      setEditingProductId(null);
    } else {
      const newProduct = {
        id: `prod-${Date.now()}`,
        name: pName.trim(),
        category: pCategory,
        priceTag: pPriceTag.trim() || 'Wholesale Price',
        description: pDesc.trim(),
        image: chosenImg,
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast('Naya product add ho gaya!');
    }
    setPName('');
    setPPriceTag('');
    setPDesc('');
    setPCustomImg('');
  };

  const startEditProduct = (prod) => {
    setEditingProductId(prod.id);
    setPName(prod.name);
    setPCategory(prod.category);
    setPPriceTag(prod.priceTag);
    setPDesc(prod.description);
    setPCustomImg(prod.image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product remove kar diya gaya.');
  };

  const handleAddOffer = (e) => {
    e.preventDefault();
    if (!oTitle.trim() || !oDesc.trim()) return;
    const newOffer = {
      id: `offer-${Date.now()}`,
      title: oTitle.trim(),
      tag: oTag.trim().toUpperCase() || 'SPECIAL OFFER',
      tagColor: oTagColor,
      description: oDesc.trim(),
      highlights: [oHighlight1.trim(), oHighlight2.trim()].filter(Boolean),
      active: true,
    };
    setOffers((prev) => [newOffer, ...prev]);
    setOTitle('');
    setODesc('');
    showToast('Naya offer live ho gaya!');
  };

  const toggleOfferActive = (id) => {
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o)));
  };

  const deleteOffer = (id) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
    showToast('Offer delete kar diya gaya.');
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Showroom Manager</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">Admin Panel</h1>
          <p className="text-sm text-stone-600 mt-1">
            Yahan se naye products, unki details aur offers add/update karein—changes turant website par live dikhenge.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDefaults}
          className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-xs font-semibold text-stone-700 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Default Data
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => setAdminTab('products')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
            adminTab === 'products'
              ? 'bg-stone-900 text-white shadow'
              : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-50'
          }`}
        >
          <Package className="w-4 h-4" />
          Manage Products ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setAdminTab('offers')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
            adminTab === 'offers'
              ? 'bg-stone-900 text-white shadow'
              : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-50'
          }`}
        >
          <Tag className="w-4 h-4" />
          Manage Offers ({offers.length})
        </button>
      </div>

      {adminTab === 'products' ? (
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm h-fit">
            <h2 className="text-lg font-extrabold text-stone-900 mb-4">
              {editingProductId ? 'Edit Product' : 'Add New Product'}
            </h2>
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  placeholder="e.g. Sagwan Royal Maharaja Bed"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-stone-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="bedroom">Beds &amp; Bedroom</option>
                    <option value="living">Sofa &amp; Living</option>
                    <option value="electronics">AV Electronics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Price / Badge</label>
                  <input
                    type="text"
                    value={pPriceTag}
                    onChange={(e) => setPPriceTag(e.target.value)}
                    placeholder="e.g. ₹22,500 or Best Price"
                    className="w-full px-3 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Product Details / Specs *</label>
                <textarea
                  rows={3}
                  required
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="Wood type, dimensions, warranty ya EMI details likhein..."
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Product Photo</label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {['bed', 'sofa', 'electronics', 'hero'].map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setPImageKey(key);
                        setPCustomImg('');
                      }}
                      className={`rounded-lg overflow-hidden border-2 transition ${
                        !pCustomImg && pImageKey === key ? 'border-amber-600 ring-2 ring-amber-200' : 'border-stone-200'
                      }`}
                    >
                      <img src={PRESET_IMAGES[key]} alt={key} className="w-full h-12 object-cover" />
                    </button>
                  ))}
                </div>
                <label className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl border border-dashed border-stone-300 hover:bg-stone-50 text-xs font-semibold text-stone-700 cursor-pointer">
                  <Upload className="w-4 h-4 text-amber-700" />
                  Upload Phone/Gallery Photo
                  <input type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
                </label>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 rounded-xl text-sm transition"
                >
                  <Plus className="w-4 h-4" />
                  {editingProductId ? 'Update Product' : 'Add Product'}
                </button>
                {editingProductId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setPName('');
                      setPPriceTag('');
                      setPDesc('');
                      setPCustomImg('');
                    }}
                    className="px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold hover:bg-stone-100"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {products.map((prod) => (
              <div key={prod.id} className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
                <img src={prod.image} alt={prod.name} className="w-20 h-16 rounded-xl object-cover shrink-0 bg-stone-100" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-stone-900 text-sm truncate">{prod.name}</h3>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">{prod.priceTag}</span>
                  </div>
                  <p className="text-xs text-stone-600 line-clamp-2 mt-1">{prod.description}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditProduct(prod)}
                    aria-label="Edit Product"
                    className="p-2 rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(prod.id)}
                    aria-label="Delete Product"
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm h-fit">
            <h2 className="text-lg font-extrabold text-stone-900 mb-4">Add New Offer / Combo</h2>
            <form onSubmit={handleAddOffer} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Offer Title *</label>
                <input
                  type="text"
                  required
                  value={oTitle}
                  onChange={(e) => setOTitle(e.target.value)}
                  placeholder="e.g. Lagan Special ₹65,000 Package"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Badge Text</label>
                  <input
                    type="text"
                    value={oTag}
                    onChange={(e) => setOTag(e.target.value)}
                    placeholder="e.g. FESTIVE DEAL"
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Badge Color</label>
                  <select
                    value={oTagColor}
                    onChange={(e) => setOTagColor(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="amber">Gold / Amber</option>
                    <option value="blue">Blue</option>
                    <option value="emerald">Green</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Offer Description *</label>
                <textarea
                  rows={3}
                  required
                  value={oDesc}
                  onChange={(e) => setODesc(e.target.value)}
                  placeholder="Offer me kya kya milega aur kab tak valid hai..."
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={oHighlight1}
                  onChange={(e) => setOHighlight1(e.target.value)}
                  placeholder="Highlight 1"
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl"
                />
                <input
                  type="text"
                  value={oHighlight2}
                  onChange={(e) => setOHighlight2(e.target.value)}
                  placeholder="Highlight 2"
                  className="w-full px-3 py-2 text-xs border border-stone-300 rounded-xl"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 rounded-xl text-sm transition"
              >
                <Plus className="w-4 h-4" />
                Publish Offer
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {offers.map((offer) => (
              <div key={offer.id} className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">{offer.tag}</span>
                    <h3 className="font-bold text-stone-900 text-sm">{offer.title}</h3>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${offer.active ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'}`}>
                      {offer.active ? 'Live' : 'Paused'}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1.5">{offer.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleOfferActive(offer.id)}
                    className="px-2.5 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold hover:bg-stone-100"
                  >
                    {offer.active ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteOffer(offer.id)}
                    aria-label="Delete Offer"
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
