
import { Heart, Utensils, Search, ShoppingBag, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Nigerian Favourites",
    description:
      "Explore familiar meals and traditional flavours inspired by Nigerian food culture.",
  },
  {
    icon: Utensils,
    title: "Plenty of Variety",
    description:
      "Discover rice dishes, soups, swallow, proteins and other meal options.",
  },
  {
    icon: Search,
    title: "Easy to Explore",
    description:
      "Find meals quickly with a menu you can browse and filter with ease.",
  },
  {
    icon: ShoppingBag,
    title: "Simple Ordering",
    description:
      "Add your preferred meals to your order and review your selections.",
  },
];

function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="scroll-mt-24 bg-[#fff8f1] px-5 py-16 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
            Why MP Meal
          </p>

          <h2 className="heading-font mt-4 text-3xl font-bold leading-tight text-gray-950 sm:text-4xl md:text-5xl">
            Good food, made easy.
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            From exploring familiar Nigerian favourites to putting
            together your order, enjoy a straightforward way to
            discover your next meal.
          </p>
        </div>

        {/* Features */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-orange-100/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-950/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-base font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Menu CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#1f2937] px-6 py-8 text-center sm:flex-row sm:text-left sm:px-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-orange-400">
              Something delicious to discover
            </p>

            <h3 className="heading-font mt-2 text-xl font-bold text-white sm:text-2xl">
              Find your next favourite meal.
            </h3>
          </div>

          <a
            href="#menu"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800"
          >
            Explore Menu
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
