
import { Plus, Flame } from "lucide-react";
import type { FoodItem } from "../data/menuData";

interface FoodCardProps {
  item: FoodItem;
  onAdd: (item: FoodItem) => void;
}

function FoodCard({ item, onAdd }: FoodCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-950/5">
      {/* Food image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-orange-50">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {item.popular && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-orange-700 shadow-sm backdrop-blur-sm">
            <Flame size={13} className="fill-orange-500 text-orange-500" />
            Popular
          </span>
        )}
      </div>

      {/* Food details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold leading-snug text-gray-900">
            {item.name}
          </h3>

          <span className="shrink-0 whitespace-nowrap text-sm font-bold text-orange-700">
            ₦{item.price.toLocaleString("en-NG")}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {item.description}
        </p>

        {/* Add to order */}
        <button
          type="button"
          onClick={() => onAdd(item)}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-orange-50 py-3.5 text-sm font-semibold text-orange-700 transition-all duration-200 hover:bg-orange-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          aria-label={`Add ${item.name} to order`}
        >
          <Plus size={17} strokeWidth={2.2} />
          Add to order
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
