
import {
  ChefHat,
  Heart,
  Utensils,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: ChefHat,
    title: "Made with Care",
    description:
      "Every meal deserves attention. We celebrate the care and passion that go into preparing enjoyable food.",
  },
  {
    number: "02",
    icon: Heart,
    title: "Nigerian Food Culture",
    description:
      "From familiar favourites to delicious traditional dishes, enjoy the flavours that make Nigerian food special.",
  },
  {
    number: "03",
    icon: Utensils,
    title: "Something for Everyone",
    description:
      "Explore a variety of meals, sides, soups and proteins to find something that suits your appetite.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "An Easy Ordering Experience",
    description:
      "Browse the menu, add your favourites to your cart and prepare your order with ease.",
  },
];

function WhyChooseUs() {
  return (
<section
  id="why-us"
  className="relative scroll-mt-24 overflow-hidden bg-[#fff7ed] px-5 py-20 lg:px-8 lg:py-28"
>
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            The MP Kitchen experience
          </span>

          <h2 className="heading-font mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Good Food.
            <span className="block text-orange-600">
              Good Reasons.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-gray-600">
            Food is more than just a meal. It's about flavour, variety
            and the little things that make every dining experience
            enjoyable.
          </p>
        </div>

        {/* Features grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group relative rounded-2xl border border-orange-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/70"
              >
                {/* Number */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-orange-300">
                    {feature.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 transition duration-300 group-hover:bg-orange-500 group-hover:text-white">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mt-8 text-xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-7 h-1 w-10 rounded-full bg-orange-200 transition-all duration-300 group-hover:w-16 group-hover:bg-orange-500" />
              </div>
            );
          })}
        </div>

        {/* Bottom call to action */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#1f2937] px-7 py-9 text-center sm:flex-row sm:text-left md:px-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
              Your next favourite meal awaits
            </p>

            <h3 className="heading-font mt-3 text-2xl font-bold text-white md:text-3xl">
              Ready to explore our menu?
            </h3>
          </div>

          <a
            href="#menu"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Explore Menu
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
