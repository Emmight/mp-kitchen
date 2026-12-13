
import { ArrowUpRight } from "lucide-react";

const galleryImages = [
  {
    image: "/foods/jollofrice.jpg",
    title: "Nigerian Jollof",
  },
  {
    image: "/foods/fufuatiegusi.jpg",
    title: "Swallow & Egusi",
  },
  {
    image: "/foods/eforiro.jpg",
    title: "Rich Efo Riro",
  },
  {
    image: "/foods/ricenchicken.jpg",
    title: "Rice & Chicken",
  },
  {
    image: "/foods/amalaewedueran.jpg",
    title: "Amala & Ewedu",
  },
  {
    image: "/foods/iyanegusi.jpg",
    title: "Iyan & Egusi",
  },
  {
    image: "/foods/yamneggnplantain.jpg",
    title: "Yam, Egg & Plantain",
  },
  {
    image: "/foods/meats2.jpg",
    title: "Assorted Delicacies",
  },
];

function GallerySection() {
  return (
    <section className="bg-white px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-bold uppercase tracking-[0.2em] text-orange-600">
              A taste of Nigeria
            </p>

            <h2 className="heading-font mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              Good food. Beautifully served.
            </h2>

            <p className="mt-3 max-w-lg leading-7 text-gray-500">
              From satisfying rice dishes to rich traditional soups,
              there's always something delicious to look forward to.
            </p>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 font-semibold text-orange-600 transition hover:gap-3 hover:text-orange-700"
          >
            Explore menu
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {galleryImages.map((item, index) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl bg-orange-50 ${
                index === 0 || index === 5
                  ? "md:row-span-1"
                  : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4 md:p-5">
                <h3 className="font-bold text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white shadow-lg shadow-orange-100 transition hover:bg-orange-600"
          >
            View our menu
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
