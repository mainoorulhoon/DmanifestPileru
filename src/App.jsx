import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  ExternalLink,
  MessageCircle,
  ChefHat,
  ArrowDown,
} from 'lucide-react';

// --- Customize your brand details here ---
const BRAND = {
  name: 'Maison Sucrée',
  tagline: 'Handcrafted Small-Batch Desserts & Artisanal Patisserie',
  heroImage:
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1800&q=85',
  address: '12, MG Road, Near Town Hall, Madanapalle, Andhra Pradesh 517325',
  hours: 'Tue – Sun: 11:00 AM – 9:30 PM (Closed Mondays)',
  googleMapsUrl: 'https://maps.google.com/?q=Madanapalle,Andhra+Pradesh',
  owner: {
    name: 'Your Name',
    role: 'Founder & Head Pastry Chef',
    bio: 'Born from a love for slow-baked French techniques and rich local ingredients, every dessert at Maison Sucrée is baked fresh each morning in small batches—no preservatives, just pure indulgence.',
    phone: '+91 98765 43210',
    whatsappNumber: '919876543210', // Country code + number, no '+' or spaces
    instagramHandle: '@maisonsucree.in',
    instagramUrl: 'https://instagram.com/',
    photo:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
  },
};

const MENU_CATEGORIES = [
  'Signature Cakes',
  'Pastries',
  'Brownies',
  'Beverages',
];

const MENU_ITEMS = {
  'Signature Cakes': [
    {
      name: 'Belgian Dark Truffle Cake',
      price: '₹850',
      desc: 'Three layers of moist cocoa sponge with 70% dark chocolate ganache.',
      tag: 'Bestseller',
      image:
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Burnt Basque Cheesecake',
      price: '₹950',
      desc: 'Caramelized exterior with a velvety, melt-in-the-mouth vanilla center.',
      tag: 'Signature',
      image:
        'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Pistachio Rose Entremet',
      price: '₹1,100',
      desc: 'Roasted pistachio mousse layered with delicate rose sponge and white chocolate.',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Classic Tiramisu',
      price: '₹780',
      desc: 'Espresso-soaked savoiardi biscuits layered with whipped mascarpone cream.',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    },
  ],
  Pastries: [
    {
      name: 'Almond Frangipane Croissant',
      price: '₹240',
      desc: 'Twice-baked butter croissant filled with toasted almond cream.',
      tag: 'Bestseller',
      image:
        'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Salted Caramel Éclair',
      price: '₹210',
      desc: 'Crisp choux pastry filled with silky sea-salt caramel custard.',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Berry Custard Tart',
      price: '₹260',
      desc: 'Vanilla bean pastry cream in a crisp shell topped with fresh seasonal berries.',
      tag: 'Fresh Daily',
      image:
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
    },
  ],
  Brownies: [
    {
      name: 'Fudge Walnut Brownie',
      price: '₹180',
      desc: 'Crinkly top, gooey dark chocolate center, and roasted Kashmiri walnuts.',
      tag: 'Bestseller',
      image:
        'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Biscoff Swirl Brownie',
      price: '₹220',
      desc: 'Rich chocolate fudge marbled with caramelized Lotus Biscoff spread.',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Hazelnut Praline Blondie',
      price: '₹200',
      desc: 'Brown-butter blonde brownie studded with white chocolate and hazelnut crunch.',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    },
  ],
  Beverages: [
    {
      name: 'Signature Hot Chocolate',
      price: '₹230',
      desc: 'Thick European-style melted dark chocolate served with a toasted marshmallow.',
      tag: 'Bestseller',
      image:
        'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Iced Vanilla Bean Latte',
      price: '₹210',
      desc: 'Double espresso over chilled milk infused with real Madagascar vanilla.',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Matcha Cream Cold Brew',
      price: '₹250',
      desc: 'Ceremonial-grade matcha layered over smooth oat milk and light sweet cream.',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
    },
  ],
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);

  return (
    <div className="min-h-screen bg-cream text-espresso font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-cream/85 backdrop-blur-md border-b border-espresso/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#home"
            className="font-serif text-2xl font-semibold tracking-wide text-espresso"
          >
            {BRAND.name}
          </a>
          <div className="hidden sm:flex items-center gap-8 text-sm font-medium text-espresso/80">
            <a href="#menu" className="hover:text-gold transition-colors">
              Menu
            </a>
            <a href="#location" className="hover:text-gold transition-colors">
              Visit Us
            </a>
            <a href="#owner" className="hover:text-gold transition-colors">
              About
            </a>
          </div>
          <a
            href={BRAND.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold px-4 py-2 rounded-full bg-espresso text-cream hover:bg-gold transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            Directions
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[92vh] flex items-center justify-center pt-16 overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={BRAND.heroImage}
            alt={BRAND.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/55 to-espresso/80" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-10 text-center max-w-3xl mx-auto px-6"
        >
          <p className="text-gold uppercase tracking-[0.28em] text-xs sm:text-sm font-medium mb-4">
            Artisanal Bakery & Dessert Studio
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl font-semibold text-cream leading-tight mb-6">
            {BRAND.name}
          </h1>
          <p className="text-cream/85 text-base sm:text-lg font-light max-w-xl mx-auto mb-10">
            {BRAND.tagline}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gold text-espresso font-semibold text-sm uppercase tracking-wider hover:bg-cream transition-colors"
            >
              Explore Menu
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-cream/50 text-cream font-medium text-sm uppercase tracking-wider hover:bg-cream/10 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Find Our Store
            </a>
          </div>
        </motion.div>
      </section>

      {/* Menu Categories Section */}
      <section id="menu" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            Crafted Fresh Daily
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso">
            Our Menu
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-5" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-espresso text-cream shadow-md'
                    : 'bg-white/70 text-espresso/75 border border-espresso/15 hover:border-gold hover:text-espresso'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {MENU_ITEMS[activeCategory].map((item) => (
              <div
                key={item.name}
                className="group flex flex-col sm:flex-row gap-5 bg-white/80 rounded-2xl p-4 border border-espresso/10 hover:border-gold/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-full sm:w-32 h-44 sm:h-32 shrink-0 rounded-xl overflow-hidden bg-espresso/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col justify-between flex-1 py-1">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-2xl font-semibold text-espresso leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-semibold text-gold whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-espresso/70 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  {item.tag && (
                    <div className="mt-3">
                      <span className="inline-block text-[11px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full bg-cream text-espresso border border-gold/40">
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Location & Hours Section */}
      <section
        id="location"
        className="py-20 px-6 bg-espresso text-cream"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
              Come Say Hello
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold">
              Visit Our Kitchen
            </h2>
          </div>

          <div className="bg-cream/5 border border-cream/15 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
            <div className="space-y-6 max-w-xl">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-gold/15 text-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium mb-1">
                    Address
                  </h3>
                  <p className="text-cream/75 text-sm leading-relaxed">
                    {BRAND.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-gold/15 text-gold shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-medium mb-1">
                    Opening Hours
                  </h3>
                  <p className="text-cream/75 text-sm">{BRAND.hours}</p>
                </div>
              </div>
            </div>

            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold text-espresso font-semibold text-sm uppercase tracking-wider hover:bg-cream transition-colors shrink-0"
            >
              Get Directions on Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Owner Details & Contact Section */}
      <section id="owner" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="bg-white/80 rounded-3xl border border-espresso/10 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 h-80 md:h-auto bg-espresso/10">
            <img
              src={BRAND.owner.photo}
              alt={BRAND.owner.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-gold text-xs uppercase tracking-[0.22em] font-semibold mb-3">
              <ChefHat className="w-4 h-4" />
              Meet the Founder
            </div>
            <h2 className="font-serif text-4xl font-semibold text-espresso mb-1">
              {BRAND.owner.name}
            </h2>
            <p className="text-sm text-espresso/60 mb-6">{BRAND.owner.role}</p>
            <p className="text-espresso/80 text-sm sm:text-base leading-relaxed mb-8">
              {BRAND.owner.bio}
            </p>

            {/* Contact Actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${BRAND.owner.whatsappNumber}?text=Hi%20${encodeURIComponent(
                  BRAND.name
                )}%2C%20I%27d%20love%20to%20inquire%20about%20your%20menu!`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${BRAND.owner.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-espresso/20 text-espresso text-sm font-medium hover:border-gold hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4" />
                {BRAND.owner.phone}
              </a>
              <a
                href={BRAND.owner.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-espresso/20 text-espresso text-sm font-medium hover:border-gold hover:text-gold transition-colors"
              >
                <svg
                  aria-hidden="true"
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
                {BRAND.owner.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-espresso/10 py-8 px-6 text-center text-xs text-espresso/60">
        <p>
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}