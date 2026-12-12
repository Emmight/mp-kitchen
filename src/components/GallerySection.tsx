import { ArrowUpRight } from "lucide-react";

const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900&q=85",
    title: "Rice dishes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85",
    title: "Delicious meals",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900&q=85",
    title: "Grilled favourites",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&q=85",
    title: "Fish dishes",
  },
];

function GallerySection() {
  return (
    <section className="bg-white px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-bold uppercase tracking-[0.2em] text-orange-600">
              Food gallery
            </p>

            <h2 className="heading-font mt-3 text-4xl font-bold text-gray-900">
              A feast for the eyes.
            </h2>

            <p className="mt-3 max-w-lg text-gray-500">
              Explore some of the delicious possibilities waiting for you.
            </p>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 font-semibold text-orange-600 hover:text-orange-700"
          >
            Explore menu
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {galleryImages.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl bg-orange-50"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-4">
                <h3 className="font-bold text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
