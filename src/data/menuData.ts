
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
  "Swallow",
  "Proteins",
  "Sides & Others",
];

export const menuItems: FoodItem[] = [
  {
    id: 1,
    name: "Jollof Rice",
    description: "Rich and flavourful Nigerian-style jollof rice.",
    price: 2500,
    category: "Rice",
    image: "/foods/jollofrice.jpg",
    popular: true,
  },
  {
    id: 2,
    name: "Fried Rice",
    description: "Delicious fried rice prepared with vegetables.",
    price: 2800,
    category: "Rice",
    image: "/foods/fried-rice.jpg",
  },
  {
    id: 3,
    name: "Fufu and Egusi",
    description: "Traditional Nigerian egusi soup served with fufu.",
    price: 2000,
    category: "Swallow",
    image: "/foods/fufuatiegusi.jpg",
    popular: true,
  },
  {
    id: 4,
    name: "Efo Riro",
    description: "Rich and delicious Nigerian vegetable soup.",
    price: 2200,
    category: "Soups",
    image: "/foods/eforiro.jpg",
  },
  {
    id: 5,
    name: "Meat Assortment",
    description: "A delicious selection of assorted meats.",
    price: 3500,
    category: "Proteins",
    image: "/foods/meatss.jpg",
    popular: true,
  },
  {
    id: 6,
    name: "Beans and Plantain",
    description: "A satisfying combination of beans and fried plantain.",
    price: 1800,
    category: "Sides & Others",
    image: "/foods/beansnplantain.jpg",
  },
  {
    id: 7,
    name: "Amala and Ewedu",
    description: "Classic Nigerian amala served with ewedu.",
    price: 2000,
    category: "Swallow",
    image: "/foods/amalaewedueran.jpg",
  },
  {
    id: 8,
    name: "Iyan and Egusi",
    description: "Smooth pounded yam served with rich egusi soup.",
    price: 2500,
    category: "Swallow",
    image: "/foods/iyanegusi.jpg",
  },
  {
    id: 9,
    name: "Porridge",
    description: "A hearty and delicious Nigerian-style porridge.",
    price: 2000,
    category: "Sides & Others",
    image: "/foods/porridge.jpg",
  },
  {
    id: 10,
    name: "Rice and Stew",
    description: "Tasty rice served with rich Nigerian stew.",
    price: 2000,
    category: "Rice",
    image: "/foods/riceandstew.jpg",
  },
  {
    id: 11,
    name: "Rice and Chicken",
    description: "A satisfying rice meal served with chicken.",
    price: 3000,
    category: "Rice",
    image: "/foods/ricenchicken.jpg",
    popular: true,
  },
  {
    id: 12,
    name: "Semovita and Ewedu",
    description: "Soft semovita served with traditional ewedu soup.",
    price: 2000,
    category: "Swallow",
    image: "/foods/semoatiewedu.jpg",
  },
  {
    id: 13,
    name: "Soup and Assorted Meat",
    description: "Traditional soup served with assorted meat.",
    price: 2500,
    category: "Soups",
    image: "/foods/soupmeat.jpg",
  },
  {
    id: 14,
    name: "Stewed Rice and Meat",
    description: "Flavourful stewed rice served with meat.",
    price: 2800,
    category: "Rice",
    image: "/foods/stewedricemeat.jpg",
  },
  {
    id: 15,
    name: "Yam and Egg",
    description: "Boiled yam served with delicious egg sauce.",
    price: 1800,
    category: "Sides & Others",
    image: "/foods/yamandegg.jpg",
  },
  {
    id: 16,
    name: "Yam, Egg and Plantain",
    description: "A filling combination of yam, egg and fried plantain.",
    price: 2500,
    category: "Sides & Others",
    image: "/foods/yamneggnplantain.jpg",
  },
  {
    id: 17,
    name: "Assorted Meat",
    description: "A selection of tasty Nigerian-style assorted meat.",
    price: 3000,
    category: "Proteins",
    image: "/foods/meats2.jpg",
  },
];

export interface CartItem extends FoodItem {
  quantity: number;
}
