import { Plus, Flame } from "lucide-react";
import type { FoodItem } from "../data/menuData";

interface FoodCardProps {
  item: FoodItem;
  onAdd: (item: FoodItem) => void;
}

function FoodCard({ item, onAdd }: FoodCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden bg-orange-50">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {item.popular && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-orange-600 shadow">
            <Flame size={13} />
            Popular
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-bold text-gray-900">{item.name}</h3>
          <span className="whitespace-nowrap text-sm font-bold text-orange-600">
            ₦{item.price.toLocaleString("en-NG")}
          </span>
        </div>

        <p className="mt-2 min-h-10 text-sm leading-5 text-gray-500">
          {item.description}
        </p>

        <button
          onClick={() => onAdd(item)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-50 py-3 text-sm font-bold text-orange-600 transition hover:bg-orange-500 hover:text-white"
        >
          <Plus size={17} />
          Add to order
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
