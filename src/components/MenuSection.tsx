
import { useEffect, useState } from "react";
import {
  Search,
  X,
  UtensilsCrossed,
  CheckCircle2,
} from "lucide-react";
import { categories, menuItems, type FoodItem } from "../data/menuData";
import FoodCard from "./FoodCard";

interface MenuSectionProps {
  onAdd: (item: FoodItem) => void;
}

function MenuSection({ onAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [toast, setToast] = useState<{
    id: number;
    message: string;
  } | null>(null);

  // Automatically dismiss notification
  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [toast]);

  // Handle adding a meal
  const handleAdd = (item: FoodItem) => {
    onAdd(item);

    setToast({
      id: Date.now(),
      message: `${item.name} added to your order`,
    });
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="menu"
      className="scroll-mt-24 bg-[#fffdfb] px-5 py-20 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
            Explore our menu
          </p>

          <h2 className="heading-font mt-4 text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
            Deliciousness in every bite
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Explore a variety of meals and find something you'll love.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mt-10 max-w-lg">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm transition-all duration-200 focus-within:border-orange-400 focus-within:ring-4 focus-within:ring-orange-100">
            <Search size={19} className="shrink-0 text-orange-600" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search meals..."
              aria-label="Search meals"
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="rounded-full p-1 text-gray-400 transition hover:bg-orange-50 hover:text-orange-600"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="mt-8">
          <div
            className="flex gap-2.5 overflow-x-auto pb-3 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
            aria-label="Filter meals by category"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-orange-600 bg-orange-600 text-white shadow-sm"
                      : "border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        <div className="mt-8 flex items-center justify-between border-b border-gray-100 pb-4">
          <p className="text-sm font-medium text-gray-700">
            {activeCategory === "All" ? "All meals" : activeCategory}
          </p>

          <p className="text-xs text-gray-500">
            {filteredItems.length}{" "}
            {filteredItems.length === 1 ? "meal" : "meals"} found
          </p>
        </div>

        {/* Food cards */}
        {filteredItems.length > 0 ? (
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onAdd={handleAdd}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
              <UtensilsCrossed
                size={27}
                strokeWidth={1.5}
                className="text-orange-500"
              />
            </div>

            <h3 className="mt-5 text-lg font-bold text-gray-900">
              No meals found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              We couldn't find anything matching your search. Try another
              meal name or explore a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-6 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Add-to-cart notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-0 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-4 shadow-2xl shadow-gray-900/10 animate-[toast-in_0.25s_ease-out]"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-gray-900">
              Added to your order
            </p>
            <p className="truncate text-xs text-gray-500">
              {toast.message}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={17} />
          </button>
        </div>
      )}
    </section>
  );
}

export default MenuSection;
