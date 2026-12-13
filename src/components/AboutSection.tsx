
import { Heart, Utensils, CookingPot } from "lucide-react";

const values = [
  {
    icon: CookingPot,
    title: "Food worth looking forward to",
    description:
      "A selection of familiar meals and traditional Nigerian favourites.",
  },
  {
    icon: Utensils,
    title: "Flavours we know and love",
    description:
      "From hearty soups to satisfying rice dishes, there's plenty to explore.",
  },
  {
    icon: Heart,
    title: "A place for good food",
    description:
      "Bringing together meals that make everyday dining enjoyable.",
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#fff8f1] px-5 py-20 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-16">
        {/* Image */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl bg-orange-100">
            <img
              src="/foods/restaurantstew2.jpg"
              alt="Traditional Nigerian food served with egusi soup"
              loading="lazy"
              className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div className="absolute -bottom-5 right-4 border border-gray-100 bg-white px-6 py-4 shadow-lg sm:-right-5">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
              Good food
            </p>
            <p className="heading-font mt-1 text-xl font-bold text-gray-900">
              The MP Meal way.
            </p>
          </div>
        </div>

        {/* About content */}
        <div className="pt-3 md:pt-0">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
            A little about us
          </p>

          <h2 className="heading-font mt-4 max-w-xl text-4xl font-bold leading-[1.15] tracking-tight text-gray-950 sm:text-5xl">
            Familiar flavours, meals to enjoy.
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600">
            Good food has a way of bringing people together.
            At MP Meal, you can explore a variety of meals
            inspired by the flavours and food traditions we know
            and love.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-600">
            Whether you're in the mood for rice, traditional soups,
            swallow or something on the side, there's a meal
            waiting to catch your attention.
          </p>

          {/* Brand values */}
          <div className="mt-9 border-t border-orange-200">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="flex gap-4 border-b border-orange-200 py-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-orange-700">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      {value.title}
                    </h3>

                    <p className="mt-1 max-w-md text-sm leading-6 text-gray-600">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
