export interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
}

export const categories = [
  "All",
  "Rice",
  "Soups",
  "Proteins",
  "Sides",
];

export const menuItems: FoodItem[] = [
  {
    id: 1,
    name: "Jollof Rice",
    description: "Rich Nigerian party-style jollof rice.",
    price: 2500,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700",
    popular: true,
  },
  {
    id: 2,
    name: "Fried Rice",
    description: "Delicious fried rice with vegetables.",
    price: 2800,
    category: "Rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
  },
  {
    id: 3,
    name: "Egusi Soup",
    description: "Traditional Nigerian melon seed soup.",
    price: 2000,
    category: "Soups",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    popular: true,
  },
  {
    id: 4,
    name: "Efo Riro",
    description: "Rich vegetable soup prepared Nigerian style.",
    price: 2200,
    category: "Soups",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
  },
  {
    id: 5,
    name: "Grilled Chicken",
    description: "Well-seasoned and grilled chicken.",
    price: 3500,
    category: "Proteins",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700",
    popular: true,
  },
  {
    id: 6,
    name: "Fried Plantain",
    description: "Golden, sweet and freshly fried plantain.",
    price: 1200,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=700",
  },
  {
    id: 7,
    name: "Grilled Fish",
    description: "Seasoned fish grilled to perfection.",
    price: 4500,
    category: "Proteins",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700",
  },
  {
    id: 8,
    name: "Pounded Yam",
    description: "Soft and smooth traditional swallow.",
    price: 1000,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
  },
];

export interface CartItem extends FoodItem {
  quantity: number;
}
