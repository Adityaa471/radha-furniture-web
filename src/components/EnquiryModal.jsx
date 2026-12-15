import React from 'react';
import { X, Copy } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/showroomData';

export default function EnquiryModal({ enquiryItem, onClose, onCopy, enquiryText }) {
  if (!enquiryItem) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-extrabold text-stone-900">Product Price Enquiry</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-stone-600">
          Selected Item: <strong className="text-amber-800">{enquiryItem}</strong>
        </p>
        <div className="mt-4 bg-stone-50 p-3.5 rounded-xl border border-stone-200 text-xs text-stone-700">
          Showroom WhatsApp: <strong>+91 99423 96511</strong>
          <br />
          Direct message ready hai—neeche click karke WhatsApp par bhejein ya message copy karein.
        </div>
        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition"
          >
            Open WhatsApp
          </a>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center justify-center gap-1.5 bg-stone-200 hover:bg-stone-300 text-stone-900 font-semibold py-2.5 px-4 rounded-xl text-sm transition"
          >
            <Copy className="w-4 h-4" />
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
