
import { useState } from "react";
import { Search, X } from "lucide-react";
import { categories, menuItems, type FoodItem } from "../data/menuData";
import FoodCard from "./FoodCard";

interface MenuSectionProps {
  onAdd: (item: FoodItem) => void;
}

function MenuSection({ onAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="bg-white px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-bold uppercase tracking-[0.2em] text-orange-600">
            Our menu
          </p>

          <h2 className="heading-font mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
            Deliciousness in every bite
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
            Explore a variety of delicious meals and find your next favourite.
          </p>
        </div>

        {/* Search bar */}
        <div className="mx-auto mt-10 max-w-xl">
          <div className="flex items-center gap-3 rounded-full border border-orange-100 bg-orange-50 px-5 py-4 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
            <Search size={20} className="shrink-0 text-orange-500" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for your favourite meal..."
              aria-label="Search meals"
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="text-gray-400 transition hover:text-orange-600"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-100"
                  : "bg-orange-50 text-gray-600 hover:bg-orange-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Food items */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              onAdd={onAdd}
            />
          ))}
        </div>

        {/* Empty search state */}
        {filteredItems.length === 0 && (
          <div className="py-16 text-center">
            <Search size={35} className="mx-auto text-orange-300" />

            <h3 className="mt-4 text-lg font-bold text-gray-800">
              No meals found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another search or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-5 font-semibold text-orange-600 hover:text-orange-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default MenuSection;
