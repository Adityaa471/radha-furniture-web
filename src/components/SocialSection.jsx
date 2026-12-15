import React from 'react';
import { Youtube, Facebook, Instagram } from 'lucide-react';

export default function SocialSection() {
  return (
    <section id="social" className="py-12 sm:py-16 bg-gradient-to-br from-[#3b2314] via-[#5c3720] to-[#78472a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-amber-200 text-xs font-semibold mb-3">
          21.4K+ YouTube Subscribers • 327+ Showroom Videos
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold">Follow Us for Latest Designs &amp; Daily Offers</h2>
        <p className="text-amber-100/90 text-sm sm:text-base max-w-2xl mx-auto mt-2">
          Har naye furniture design, wedding package offer aur customer delivery video dekhne ke liye hamare social media channels se judein.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mt-8">
          <a
            href="https://www.youtube.com/@radha.furniture970"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-5 rounded-2xl shadow-lg transition"
          >
            <Youtube className="w-6 h-6 shrink-0" />
            <div className="text-left">
              <div className="text-sm">YouTube Channel</div>
              <div className="text-[11px] text-red-100 font-normal">@radha.furniture970</div>
            </div>
          </a>
          <a
            href="https://www.facebook.com/share/179BkyrVjo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-5 rounded-2xl shadow-lg transition"
          >
            <Facebook className="w-6 h-6 shrink-0" />
            <div className="text-left">
              <div className="text-sm">Facebook Page</div>
              <div className="text-[11px] text-blue-100 font-normal">Latest Showroom Posts</div>
            </div>
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-95 text-white font-bold py-4 px-5 rounded-2xl shadow-lg transition"
          >
            <Instagram className="w-6 h-6 shrink-0" />
            <div className="text-left">
              <div className="text-sm">Instagram Reels</div>
              <div className="text-[11px] text-pink-100 font-normal">Trending Designs</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
