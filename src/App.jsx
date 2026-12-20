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
  Sparkles,
} from 'lucide-react';

const BRAND = {
  name: "D' 11:11 Manifest Pileru",
  tagline: 'Good Desserts, Brighter People — Sweet Cravings? Make a Wish at 11:11',
  // takeawayNote: 'Extra ₹10 for each takeaway',
  heroImage:
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1800&q=85',
  address: 'Kadapa road, Gopi complex,Opposite Sana restaurant, Pileru, Andhra Pradesh.',
  hours: 'Daily: 5:00 PM – 10:00 PM',
  googleMapsUrl: 'https://maps.app.goo.gl/NgBckEoETop96NrA6',
  owner: {
    name: 'Dildar Ali Khan',
    role: "Stall Owner — D' 11:11 Manifest Pileru",
    bio: 'Small-batch cheesecakes, fudgy brownies, Turkish kunafas, tres leches, salankatia, and loaded bowls crafted for late-night cravings and celebrations.',
    phone: '+91 97038 54077',
    whatsappNumber: '919703854077',
    instagramHandle: '@d_11.11manifest',
    instagramUrl: 'https://www.instagram.com/d_11.11manifest/',
    photo:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
  },
};

const CATEGORY_FALLBACK_IMAGES = {
  'Cheesy Blast':
    'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
  Brownies:
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
  Delights:
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
  'Chocolate Desserts':
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
  'Italian Desserts':
    'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
  'Turkish Desserts':
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80',
  'Tres Leches':
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
  Salankatia:
    'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=600&q=80',
  Bowls:
    'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80',
  Toppings:
    'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80',
};

const MENU_CATEGORIES = [
  'Cheesy Blast',
  'Brownies',
  'Delights',
  'Chocolate Desserts',
  'Italian Desserts',
  'Turkish Desserts',
  'Tres Leches',
  'Salankatia',
  'Bowls',
  'Toppings',
];

const MENU_ITEMS = {
  'Cheesy Blast': [
    { name: 'Newyork Cheesecake', price: '₹129', desc: 'Classic baked cheesecake slice.', tag: null },
    { name: 'Berry Blast Cheesecake', price: '₹149', desc: 'Creamy cheesecake topped with berries.', tag: null },
    { name: 'Triple Chocolate Cheesecake', price: '₹159', desc: 'Rich three-chocolate cheesecake.', tag: null },
    { name: 'Chocolate Cheesecake', price: '₹169', desc: 'Decadent cocoa cheesecake.', tag: null },
    { name: 'Choco Delicious Cheesecake', price: '₹169', desc: 'House-style chocolate cheesecake.', tag: null },
    { name: 'Nutella Cheesecake', price: '₹169', desc: 'Hazelnut-chocolate cheesecake.', tag: null },
    { name: 'Biscoff Cheesecake', price: '₹169', desc: 'Caramelized biscuit cheesecake.', tag: null },
    { name: 'Oreo Cheesecake', price: '₹179', desc: 'Cookies-and-cream cheesecake.', tag: null },
    { name: 'Pistachio Kunafa Cheesecake', price: '₹199', desc: 'Pistachio & crispy kunafa cheesecake.', tag: 'Signature' },
  ],
  Brownies: [
    { name: 'Triple Chocolate Brownie', price: '₹99', desc: 'Fudgy triple-chocolate brownie.', tag: 'Bestseller' },
    { name: 'Brownie with Vanilla', price: '₹129', desc: 'Warm brownie paired with vanilla.', tag: null },
    { name: 'Brownie with Nutella', price: '₹149', desc: 'Brownie finished with Nutella.', tag: null },
    { name: 'Biscoff Brownie', price: '₹149', desc: 'Brownie with Biscoff flavor.', tag: null },
    { name: 'Signature Brownie', price: '₹179', desc: 'House special brownie.', tag: 'Signature' },
    { name: 'Pistachio Kunafa Brownie', price: '₹199', desc: 'Brownie layered with pistachio kunafa.', tag: null },
    { name: 'Berry Brownie Smash', price: '₹249', desc: 'Loaded brownie & berry smash.', tag: null },
  ],
  Delights: [
    { name: 'Apricot Delight', price: '₹149', desc: 'Sweet apricot dessert delight.', tag: null },
    { name: 'Mango Delight', price: '₹169', desc: 'Creamy mango delight.', tag: null },
    { name: 'London Strawberry', price: '₹169', desc: 'Classic strawberry delight.', tag: null },
    { name: 'Jack Fruit Delight', price: '₹179', desc: 'Tropical jackfruit delight.', tag: null },
  ],
  'Chocolate Desserts': [
    { name: 'Matilda', price: '₹149', desc: 'Rich chocolate cake slice.', tag: 'Bestseller' },
    { name: 'Hot Brownie Fudge', price: '₹149', desc: 'Warm brownie topped with fudge.', tag: null },
    { name: 'Triple Chocolate Cake', price: '₹159', desc: 'Layered triple-chocolate cake.', tag: null },
    { name: 'Hot Chocolate Fudge', price: '₹169', desc: 'Classic hot fudge dessert.', tag: null },
    { name: 'Death By Chocolate', price: '₹179', desc: 'Loaded multi-texture chocolate bowl.', tag: null },
    { name: 'Choco Caramel Cake', price: '₹179', desc: 'Chocolate cake with caramel.', tag: null },
  ],
  'Italian Desserts': [
    { name: 'Tiramisu', price: '₹189', desc: 'Coffee-soaked Italian classic.', tag: null },
    { name: 'Mango Tiramisu (Seasonal)', price: '₹199', desc: 'Seasonal mango twist on tiramisu.', tag: 'Seasonal' },
  ],
  'Turkish Desserts': [
    { name: 'Classic Cheese Kunafa', price: '₹169', desc: 'Crispy pastry with melted cheese.', tag: null },
    { name: 'Triple Chocolate Kunafa', price: '₹199', desc: 'Kunafa with triple chocolate.', tag: null },
    { name: 'Mango Kunafa (Seasonal)', price: '₹199', desc: 'Seasonal mango kunafa.', tag: 'Seasonal' },
    { name: 'Kitkat Crunch Kunafa', price: '₹199', desc: 'Kunafa with KitKat crunch.', tag: null },
    { name: 'Kunafa with Icecream', price: '₹219', desc: 'Warm kunafa served with ice cream.', tag: null },
    { name: 'Dry Fruit Kunafa', price: '₹229', desc: 'Kunafa loaded with dry fruits.', tag: null },
    { name: 'Nuttypistachio Kunafa', price: '₹229', desc: 'Nutty pistachio kunafa.', tag: null },
  ],
  'Tres Leches': [
    { name: 'Classic Tresleches', price: '₹199', desc: 'Three-milk soaked sponge cake.', tag: null },
    { name: 'Pistachio Tresleches', price: '₹229', desc: 'Pistachio-infused tres leches.', tag: null },
    { name: 'Lotus Biscoff Tresleches', price: '₹229', desc: 'Biscoff-topped tres leches.', tag: null },
  ],
  Salankatia: [
    { name: 'Pistachio Salankatia', price: '₹249', desc: 'Pistachio salankatia dessert.', tag: null },
    { name: 'Nutella Salankatia', price: '₹249', desc: 'Nutella salankatia dessert.', tag: null },
    { name: 'Nuttypistachio Salankatia', price: '₹269', desc: 'Extra-nutty pistachio salankatia.', tag: null },
    { name: 'Trio Salankatia', price: '₹279', desc: 'Three-flavor salankatia.', tag: null },
  ],
  Bowls: [
    { name: 'Dream Cake', price: '₹269', desc: 'Signature layered dream cake bowl.', tag: 'Bestseller' },
    { name: 'Chocolate Loaded Bowl', price: '₹249', desc: 'Heavy chocolate dessert bowl.', tag: null },
    { name: 'Choco almond NutellaBowl', price: '₹279', desc: 'Chocolate, almond & Nutella bowl.', tag: null },
    { name: 'Cookie Seopie', price: '₹279', desc: 'Verify spelling from board ("Cookie Seopie").', tag: null },
  ],
  Toppings: [
    { name: 'Ice Cream Scoop', price: '₹49', desc: 'Add-on scoop.', tag: null },
    { name: 'Choco Cashew Drops', price: '₹69', desc: 'Add-on chocolate cashew drops.', tag: null },
    { name: 'Choco Almond Drops', price: '₹79', desc: 'Add-on chocolate almond drops.', tag: null },
  ],
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);
  const fallbackImage = CATEGORY_FALLBACK_IMAGES[activeCategory] || BRAND.heroImage;

  return (
    <div className="min-h-screen bg-cream text-espresso font-sans">
      <nav className="fixed top-0 inset-x-0 z-50 bg-cream/85 backdrop-blur-md border-b border-espresso/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#home"
            className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-espresso"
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

      <section
        id="home"
        className="relative min-h-[90vh] flex items-center justify-center pt-16 overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={BRAND.heroImage}
            alt={BRAND.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/60 to-espresso/85" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-10 text-center max-w-3xl mx-auto px-6"
        >
          <p className="inline-flex items-center gap-2 text-gold uppercase tracking-[0.25em] text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            10 Categories • Fresh Daily
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl font-semibold text-cream leading-tight mb-5">
            {BRAND.name}
          </h1>
          <p className="text-cream/85 text-base sm:text-lg font-light max-w-xl mx-auto mb-9">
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
              Find Our Stall
            </a>
          </div>
        </motion.div>
      </section>

      <section id="menu" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            {BRAND.takeawayNote}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso">
            Our Menu
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-5" />
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-espresso text-cream shadow-md'
                    : 'bg-white/75 text-espresso/80 border border-espresso/15 hover:border-gold hover:text-espresso'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {MENU_ITEMS[activeCategory].map((item) => (
              <div
                key={item.name}
                className="group flex flex-col sm:flex-row gap-5 bg-white/85 rounded-2xl p-4 border border-espresso/10 hover:border-gold/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-full sm:w-28 h-40 sm:h-28 shrink-0 rounded-xl overflow-hidden bg-espresso/5">
                  <img
                    src={item.image || fallbackImage}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col justify-between flex-1 py-0.5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-2xl font-semibold text-espresso leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-semibold text-gold whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-espresso/70 mt-1.5 leading-relaxed">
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

      <section id="location" className="py-20 px-6 bg-espresso text-cream">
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
                    Opening Hours & Takeaway
                  </h3>
                  <p className="text-cream/75 text-sm">
                    {BRAND.hours} • {'Extra ₹10 for each takeaway'}
                  </p>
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

      <section id="owner" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="bg-white/85 rounded-3xl border border-espresso/10 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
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
              Meet the Stall Owner
            </div>
            <h2 className="font-serif text-4xl font-semibold text-espresso mb-1">
              {BRAND.owner.name}
            </h2>
            <p className="text-sm text-espresso/60 mb-6">{BRAND.owner.role}</p>
            <p className="text-espresso/80 text-sm sm:text-base leading-relaxed mb-8">
              {BRAND.owner.bio}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${BRAND.owner.whatsappNumber}?text=Hi%20${encodeURIComponent(
                  BRAND.name
                )}%2C%20I%27d%20love%20to%20order!`}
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

      <footer className="border-t border-espresso/10 py-8 px-6 text-center text-xs text-espresso/60">
        <p>
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}