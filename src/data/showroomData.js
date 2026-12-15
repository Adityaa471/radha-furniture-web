export const WHATSAPP_NUMBER = '919942396511';
export const STORAGE_KEY_PRODUCTS = 'rfc_products_v1';
export const STORAGE_KEY_OFFERS = 'rfc_offers_v1';

export const PRESET_IMAGES = {
  hero: '/images/hero.jpg',
  bed: '/images/bed.jpg',
  sofa: '/images/sofa.jpg',
  electronics: '/images/electronics.jpg',
  logo: '/images/logo.jpg',
};

export const DEFAULT_OFFERS = [
  {
    id: 'offer-wedding',
    tag: 'MOST POPULAR',
    tagColor: 'amber',
    title: '₹51,000 Wedding Combo',
    description:
      'Shaadi ka poora saman ek saath budget-friendly wholesale rate par—Box Bed, Almirah, Dressing Table aur zaroori ghar ka saman.',
    highlights: ['Custom color & design option', '300 KM Free Delivery included'],
    active: true,
  },
  {
    id: 'offer-emi',
    tag: 'EASY FINANCE',
    tagColor: 'blue',
    title: 'Loan / EMI Facility Available',
    description:
      'Ab budget ki chinta chhodein! Furniture aur AV Electronics dono par asaan monthly EMI par kharidari karein.',
    highlights: ['Fast showroom approval', 'Cash & UPI also accepted'],
    active: true,
  },
  {
    id: 'offer-delivery',
    tag: 'FREE DELIVERY',
    tagColor: 'emerald',
    title: '300 KM Free Home Delivery',
    description:
      'Saran, Chhapra, Siwan aur aas-paas ke 300 KM ke daayre me safe aur guaranteed home delivery.',
    highlights: ['Safe loading & unloading', 'Direct from factory warehouse'],
    active: true,
  },
];

export const DEFAULT_PRODUCTS = [
  {
    id: 'bed-sheesham',
    name: 'Solid Wood Box Double Bed',
    category: 'bedroom',
    priceTag: 'Wholesale Price',
    description: 'Strong storage box bed with head-back design. Custom polish & size available.',
    image: PRESET_IMAGES.bed,
  },
  {
    id: 'sofa-5seater',
    name: 'Designer 5-Seater Sofa Set',
    category: 'living',
    priceTag: 'Custom Colors',
    description: 'High-density foam & teak wood frame sofa set with matching center table.',
    image: PRESET_IMAGES.sofa,
  },
  {
    id: 'av-combo',
    name: '4K LED Smart TV & Home Appliances',
    category: 'electronics',
    priceTag: 'Easy EMI',
    description: 'Branded LED TVs, Double-Door Fridge, Washing Machine & Air Coolers at best showroom price.',
    image: PRESET_IMAGES.electronics,
  },
  {
    id: 'wedding-bedroom',
    name: 'Complete Bedroom & Wedding Set',
    category: 'bedroom',
    priceTag: '₹51,000 Combo',
    description: 'Double Bed + 3-Door Almirah + Dressing Table combo—best for marriage gifting.',
    image: PRESET_IMAGES.bed,
  },
  {
    id: 'living-showcase',
    name: 'Modular Living Room & TV Unit',
    category: 'living',
    priceTag: 'Factory Direct',
    description: 'Modern modular TV panel, coffee table & lounge chairs for stylish homes.',
    image: PRESET_IMAGES.hero,
  },
  {
    id: 'cooling-laundry',
    name: 'Refrigerator, Cooler & Washing Machine',
    category: 'electronics',
    priceTag: '300 KM Delivery',
    description: 'Top-brand home electronics with warranty, UPI & zero-hassle EMI options.',
    image: PRESET_IMAGES.electronics,
  },
];

export const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'bedroom', label: 'Beds & Bedroom' },
  { id: 'living', label: 'Sofa & Living' },
  { id: 'electronics', label: 'AV Electronics' },
];

export function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}
