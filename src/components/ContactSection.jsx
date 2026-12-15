import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, PhoneCall } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/showroomData';

export default function ContactSection({ showToast }) {
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbInterest, setCbInterest] = useState('Wedding Combo Package (₹51,000+)');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cbName.trim() || !cbPhone.trim()) return;
    const msg = `Namaste, mera naam ${cbName.trim()} (${cbPhone.trim()}) hai. Mujhe "${cbInterest}" ke baare me jankari chahiye.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    showToast('WhatsApp enquiry ready! Showroom team jaldi contact karegi.');
    setCbName('');
    setCbPhone('');
  };

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Visit Our Showroom</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">Contact &amp; Location Details</h2>
            <div className="space-y-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-stone-900">Showroom Address</div>
                  <div className="text-stone-600">Near Durga Mandir / Hanuman Mandir, Chhapra–Siwan Main Road, Kopa Bazar, Saran - 841214, Bihar</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-stone-900">Phone &amp; WhatsApp</div>
                  <div className="text-stone-600">
                    <a href="tel:+919942396511" className="font-semibold text-stone-900 hover:text-amber-700">+91 99423 96511</a>
                    {' | '}
                    <a href="tel:+919162724899" className="font-semibold text-stone-900 hover:text-amber-700">+91 91627 24899</a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-stone-900">Email</div>
                  <div className="text-stone-600">arvindkumar957050@gmail.com</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-stone-900">Opening Hours</div>
                  <div className="text-stone-600">Monday – Sunday: 9:00 AM to 7:00 PM</div>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/maps?cid=2858224300327609397"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition"
                >
                  <Navigation className="w-4 h-4" /> Open in Google Maps
                </a>
                <a
                  href="tel:+919942396511"
                  className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition"
                >
                  <PhoneCall className="w-4 h-4" /> Call Showroom Now
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm">
              <h3 className="text-xl font-extrabold text-stone-900">Request a Free Callback</h3>
              <p className="text-sm text-stone-600 mt-1">
                Apna naam aur number chhodein—hamari team aapko rate aur offer details ke saath call karegi.
              </p>
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="cbName" className="block text-xs font-semibold text-stone-700 mb-1">Your Name</label>
                  <input
                    id="cbName"
                    type="text"
                    required
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    placeholder="e.g. Rahul Kumar"
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="cbPhone" className="block text-xs font-semibold text-stone-700 mb-1">Mobile / WhatsApp Number</label>
                  <input
                    id="cbPhone"
                    type="tel"
                    required
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="cbInterest" className="block text-xs font-semibold text-stone-700 mb-1">Interested In</label>
                  <select
                    id="cbInterest"
                    value={cbInterest}
                    onChange={(e) => setCbInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                  >
                    <option value="Wedding Combo Package (₹51,000+)">Wedding Combo Package (₹51,000+)</option>
                    <option value="Wooden & Modular Furniture">Wooden &amp; Modular Furniture</option>
                    <option value="AV Electronics & Appliances">AV Electronics &amp; Appliances</option>
                    <option value="Custom Furniture Order">Custom Furniture Order</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#3b2314] to-[#78472a] text-white font-bold py-3 rounded-xl shadow hover:opacity-95 transition text-sm"
                >
                  Send Enquiry via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
