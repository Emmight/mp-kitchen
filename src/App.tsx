
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Clock3,
  Menu,
  ShoppingBag,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";

import MenuSection from "./components/MenuSection";
import CartDrawer from "./components/CartDrawer";
import AboutSection from "./components/AboutSection";
import WhyChooseUs from "./components/WhyChooseUs";
import GallerySection from "./components/GallerySection";

import type { FoodItem, CartItem } from "./data/menuData";

function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem("mp-kitchen-cart");
      return savedCart ? (JSON.parse(savedCart) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("mp-kitchen-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: FoodItem) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...currentCart, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, change: number) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <main className="relative min-h-screen bg-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-orange-100/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-3 sm:px-5 sm:py-4 lg:px-8">
          {/* Brand */}
    <a
  href="#home"
  onClick={closeMobileMenu}
  className="group flex min-w-0 items-center gap-1.5"
>
  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white shadow-md shadow-orange-200 sm:h-10 sm:w-10">
    <Utensils size={17} />
  </span>

  <span className="truncate text-lg font-extrabold tracking-tight text-gray-950 sm:text-2xl">
    MP<span className="text-orange-600">Kitchen.</span>
  </span>
</a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a
              href="#home"
              className="text-orange-600 transition hover:text-orange-700"
            >
              Home
            </a>

            <a
              href="#menu"
              className="text-gray-600 transition hover:text-orange-600"
            >
              Our Menu
            </a>

            <a
              href="#about"
              className="text-gray-600 transition hover:text-orange-600"
            >
              About Us
            </a>

            <a
              href="#why-us"
              className="text-gray-600 transition hover:text-orange-600"
            >
              Why Us
            </a>

            <a
              href="#contact"
              className="text-gray-600 transition hover:text-orange-600"
            >
              Contact
            </a>
          </nav>

          {/* Header actions */}
       <div className="flex shrink-0 items-center gap-2 sm:gap-3">
  <button
    type="button"
    onClick={() => setIsCartOpen(true)}
    className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-100 transition hover:bg-orange-600 sm:gap-2 sm:px-5 sm:py-3"
  >
    <ShoppingBag size={16} />
    <span className="hidden xs:inline sm:inline">Order</span>

    <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
      {cartCount}
    </span>
  </button>

  <button
    type="button"
    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
    aria-expanded={isMobileMenuOpen}
    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
    className="shrink-0 rounded-lg border border-orange-100 p-2 text-gray-800 transition hover:bg-orange-50 md:hidden"
  >
    {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
  </button>
</div>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <nav className="border-t border-orange-100 bg-white px-5 py-5 shadow-xl md:hidden">
            <div className="flex flex-col gap-1 text-sm font-semibold">
              {[
                { label: "Home", href: "#home" },
                { label: "Our Menu", href: "#menu" },
                { label: "About Us", href: "#about" },
                { label: "Why Us", href: "#why-us" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#fff7ed]"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border-[70px] border-orange-100/50" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:gap-10 md:py-24 lg:px-8 lg:py-28">
          {/* Hero content */}
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2.5 shadow-sm">
              <Sparkles size={16} className="text-orange-500" />

              <span className="text-xs font-bold uppercase tracking-[0.12em] text-orange-700">
                Welcome to MP Kitchen
              </span>
            </div>

            <h1 className="heading-font max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
              Your cravings.
              <span className="mt-2 block text-orange-600">
                Our kind of
              </span>
              <span className="block">delicious.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
              From satisfying rice dishes to flavour-packed soups and
              irresistible sides, discover meals that bring the joy
              of good Nigerian food closer to you.
            </p>

            {/* Hero buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-bold text-white shadow-xl shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-orange-300"
              >
                Explore Our Menu

                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-7 py-4 font-bold text-gray-800 transition hover:border-orange-400 hover:bg-orange-50"
              >
                Our Story
              </a>
            </div>

            {/* Trust / experience highlights */}
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-orange-200/80 pt-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-orange-600 shadow-sm">
                  <ChefHat size={18} />
                </span>

                <span className="text-sm font-semibold text-gray-700">
                  Food with character
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-orange-600 shadow-sm">
                  <Utensils size={18} />
                </span>

                <span className="text-sm font-semibold text-gray-700">
                  Delicious variety
                </span>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative mx-auto w-full max-w-xl">
            {/* Decorative glow */}
            <div className="absolute -inset-5 rounded-[3rem] bg-orange-300/40 blur-3xl" />

            {/* Image container */}
            <div className="relative rotate-1 overflow-hidden rounded-[2rem] border-[7px] border-white shadow-2xl shadow-orange-200/70 transition duration-500 hover:rotate-0">
              <img
                src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1200&q=90"
                alt="A delicious rice meal"
                fetchPriority="high"
                className="aspect-[4/4.2] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/5" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-2 text-xs font-bold text-white backdrop-blur-md">
                  <Sparkles size={14} />
                  A little taste of happiness
                </span>

                <h2 className="heading-font mt-4 max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Good food makes everything better.
                </h2>
              </div>
            </div>

            {/* Floating feature card */}
            <div className="absolute -left-3 top-10 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-xl sm:-left-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <HeartIcon />
              </span>

              <div>
                <p className="text-xs font-medium text-gray-500">
                  Made for food lovers
                </p>
                <p className="mt-1 text-sm font-extrabold text-gray-900">
                  Taste the joy
                </p>
              </div>
            </div>

            {/* Bottom floating card */}
            <div className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-right-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
                <CheckCircle2 size={22} />
              </span>

              <div>
                <p className="text-xs font-medium text-gray-500">
                  Your next meal
                </p>
                <p className="mt-1 text-sm font-extrabold text-gray-900">
                  Starts right here.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom transition */}
        <div className="h-2 bg-gradient-to-r from-orange-200 via-orange-500 to-orange-200" />
      </section>

      {/* MAIN CONTENT */}
      <MenuSection onAdd={addToCart} />

      <AboutSection />

      <WhyChooseUs />

      <GallerySection />

      {/* FOOTER */}
      <footer
        id="contact"
        className="relative overflow-hidden bg-gray-950 px-5 py-14 text-white"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2">
            <div>
              <a
                href="#home"
                className="inline-block text-3xl font-extrabold tracking-tight"
              >
                MP<span className="text-orange-500">Kitchen.</span>
              </a>

              <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
                Celebrating good food, familiar flavours and the
                joy of discovering your next favourite meal.
              </p>

              <a
                href="#menu"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-orange-400 transition hover:text-orange-300"
              >
                Explore our menu
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="md:ml-auto">
              <h3 className="text-lg font-bold">Explore MP Kitchen</h3>

              <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-gray-400">
                <a href="#home" className="transition hover:text-orange-400">
                  Home
                </a>

                <a href="#menu" className="transition hover:text-orange-400">
                  Our Menu
                </a>

                <a href="#about" className="transition hover:text-orange-400">
                  About Us
                </a>

                <a href="#why-us" className="transition hover:text-orange-400">
                  Why Choose Us
                </a>

                <a href="#contact" className="transition hover:text-orange-400">
                  Contact
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} MP Kitchen. All rights reserved.
            </p>

            <p className="text-xs text-gray-500">
              Good food. Good mood. Every time.
            </p>
          </div>
        </div>
      </footer>

      {/* CART DRAWER */}
      {isCartOpen && (
        <CartDrawer
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
        />
      )}
    </main>
  );
}

function HeartIcon() {
  return <Sparkles size={21} />;
}

export default App;
