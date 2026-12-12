
import { useEffect, useState } from "react";
import { ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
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
    return savedCart ? JSON.parse(savedCart) as CartItem[] : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  localStorage.setItem("mp-kitchen-cart", JSON.stringify(cart));
}, [cart]);
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  return (
    <main className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="text-2xl font-extrabold tracking-tight text-orange-600">
            MP<span className="text-gray-900"> Kitchen.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#home" className="text-orange-600">Home</a>
            <a href="#menu" className="hover:text-orange-600">Our Menu</a>
            <a href="#about" className="hover:text-orange-600">About Us</a>
            <a href="#why-us" className="hover:text-orange-600">Why Us</a>
            <a href="#contact" className="hover:text-orange-600">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            
<button
  onClick={() => setIsCartOpen(true)}
  className="flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
>
  <ShoppingBag size={17} />
  Order ({cartCount})
</button>


          <button
  type="button"
  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
  aria-expanded={isMobileMenuOpen}
  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
  className="rounded-lg border border-gray-200 p-2 md:hidden"
>
  {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
</button>
            
          </div>
        </div>
        {isMobileMenuOpen && (
  <nav className="border-t border-orange-100 bg-white px-5 py-5 md:hidden">
    <div className="flex flex-col gap-5 text-sm font-medium">
      <a
        href="#home"
        onClick={() => setIsMobileMenuOpen(false)}
        className="hover:text-orange-600"
      >
        Home
      </a>

      <a
        href="#menu"
        onClick={() => setIsMobileMenuOpen(false)}
        className="hover:text-orange-600"
      >
        Our Menu
      </a>

      <a
        href="#about"
        onClick={() => setIsMobileMenuOpen(false)}
        className="hover:text-orange-600"
      >
        About Us
      </a>
      
<a
        href="#why-us"
        onClick={() => setIsMobileMenuOpen(false)}
        className="hover:text-orange-600"
      >
        Why Us
      </a>
      
      <a
        href="#contact"
        onClick={() => setIsMobileMenuOpen(false)}
        className="hover:text-orange-600"
      >
        Contact
      </a>
    </div>
  </nav>
)}
      </header>

      <section id="home" className="bg-orange-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8">
          <div>
            <span className="mb-6 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
              Welcome to MP Kitchen
            </span>

            <h1 className="heading-font max-w-xl text-5xl font-bold leading-tight text-gray-900 md:text-6xl">
              Good food.
              <span className="block text-orange-600">Good mood.</span>
              Every time.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              Discover delicious meals made with care. Explore our menu
              and find something you'll love.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-semibold text-white shadow-lg shadow-orange-200 hover:bg-orange-600"
              >
                Explore Our Menu <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="rounded-full border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800"
              >
                Discover Us
              </a>
            </div>
          </div>


<div className="relative">
  <div className="absolute -inset-4 rounded-[2rem] bg-orange-200/60 blur-2xl" />

  <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
    <img
      src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1200&q=85"
      alt="Delicious rice meal"
      className="aspect-[4/3] w-full object-cover"
    />

    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
      <p className="text-sm font-medium text-orange-300">
        A taste worth coming back for
      </p>
      <h3 className="heading-font mt-1 text-2xl font-bold text-white">
        Made with flavour. Served with love.
      </h3>
    </div>
  </div>

  <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-6">
    <p className="text-xs font-medium text-gray-500">Your next favourite meal</p>
    <p className="mt-1 font-bold text-orange-600">Starts here.</p>
  </div>
</div>

          
        </div>
      </section>

      <MenuSection onAdd={addToCart} />

<AboutSection />
<WhyChooseUs />
<GallerySection />

      <footer id="contact" className="bg-gray-950 px-5 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">MP Kitchen.</h2>
        <p className="mt-2 text-sm text-gray-400">
          Good food. Good mood. Every time.
        </p>
        <p className="mt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} MP Kitchen. All rights reserved.
        </p>
      </footer>
      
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
