
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Menu,
  ShoppingBag,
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
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Persist cart between visits.
  useEffect(() => {
    try {
      localStorage.setItem("mp-kitchen-cart", JSON.stringify(cart));
    } catch {
      // Cart remains usable if browser storage is unavailable.
    }
  }, [cart]);

  // Show the scroll-to-top button after the visitor scrolls down.
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 450);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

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

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const navigationLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Menu", href: "#menu" },
    { label: "About Us", href: "#about" },
    { label: "Why Choose Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <main className="relative min-h-screen bg-white text-gray-900">
      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#home"
            onClick={closeMobileMenu}
            aria-label="MP Meal home"
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-600 text-white sm:h-10 sm:w-10">
              <Utensils size={19} strokeWidth={2} />
            </span>

            <span className="text-xl font-extrabold tracking-tight text-gray-950 sm:text-2xl">
              MP <span className="text-orange-600">Meal</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navigationLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-orange-600 ${
                  index === 0
                    ? "text-orange-600"
                    : "text-gray-600"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open order, ${cartCount} items`}
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 sm:px-5"
            >
              <ShoppingBag size={17} />

              <span className="hidden sm:inline">My Order</span>

              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 text-xs">
                {cartCount}
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label={
                isMobileMenuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={isMobileMenuOpen}
              onClick={() =>
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-800 transition hover:bg-gray-50 lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-gray-100 bg-white px-4 py-4 shadow-lg lg:hidden sm:px-6"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-orange-50 hover:text-orange-700"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative scroll-mt-20 overflow-hidden bg-[#fff8f1]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-6 md:grid-cols-2 md:gap-10 md:py-24 lg:px-8 lg:py-28">
          {/* Hero text */}
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
              Welcome to MP Meal
            </p>

            <h1 className="heading-font text-5xl font-bold leading-[1.12] tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
              Good food,
              <span className="mt-1 block text-orange-600">
                good moments.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
              From satisfying rice dishes to traditional soups
              and delicious sides, find something you'll love
              on the MP Meal menu.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
              >
                View Our Menu

                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#about"
                className="inline-flex items-center rounded-full border border-gray-300 bg-white px-7 py-4 text-sm font-semibold text-gray-800 transition-colors hover:border-orange-400 hover:text-orange-700"
              >
                About Us
              </a>
            </div>

            <div className="mt-12 border-t border-orange-200 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
                Something for every craving
              </p>

              <p className="mt-3 text-sm font-medium text-gray-700">
                Rice dishes <span className="mx-2 text-orange-500">/</span>
                Traditional soups <span className="mx-2 text-orange-500">/</span>
                Swallow <span className="mx-2 text-orange-500">/</span>
                More
              </p>
            </div>
          </div>

          {/* Hero photograph */}
          <div className="relative mx-auto w-full max-w-xl md:pl-5">
            <div className="overflow-hidden rounded-2xl bg-orange-100 shadow-xl shadow-orange-900/10">
              <img
                src="/foods/restaurantstew.jpg"
                alt="A Nigerian meal from MP Meal"
                fetchPriority="high"
                className="aspect-[4/4.1] w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
              />
            </div>

            <div className="absolute -bottom-5 left-5 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-lg sm:left-0">
              <p className="text-xs font-medium text-gray-500">
                At the table
              </p>

              <p className="heading-font mt-1 text-xl font-bold text-gray-900">
                Your next favourite meal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <div id="menu" className="scroll-mt-24">
        <MenuSection onAdd={addToCart} />
      </div>

      {/* ABOUT */}
      <AboutSection />

      {/* WHY CHOOSE US */}
      <WhyChooseUs />

      {/* GALLERY */}
      <GallerySection />

      {/* FOOTER */}
      <footer
        id="contact"
        className="scroll-mt-20 bg-[#171717] px-5 py-14 text-white sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-white/10 pb-10 md:grid-cols-2">
            {/* Brand information */}
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-2.5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-600 text-white">
                  <Utensils size={18} />
                </span>

                <span className="text-2xl font-extrabold tracking-tight">
                  MP <span className="text-orange-500">Meal</span>
                </span>
              </a>

              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                Explore our menu and discover a selection of
                Nigerian meals, traditional favourites and
                satisfying combinations.
              </p>

              <a
                href="#menu"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
              >
                Browse the menu
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Footer navigation */}
            <div className="md:ml-auto md:w-64">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white">
                Explore
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
                {navigationLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-orange-400"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col gap-3 pt-7 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} MP Meal. All rights reserved.
            </p>

            <a
              href="#home"
              className="transition-colors hover:text-orange-400"
            >
              Back to home
            </a>
          </div>
        </div>
      </footer>

      {/* SCROLL TO TOP */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        aria-hidden={!showScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        className={`fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg shadow-gray-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 sm:bottom-8 sm:right-8 ${
          showScrollTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={21} />
      </button>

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

export default App;
