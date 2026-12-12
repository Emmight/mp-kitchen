import { Heart, Utensils, Sparkles } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Made with care",
    description:
      "We believe good food starts with attention and care in every preparation.",
  },
  {
    icon: Utensils,
    title: "Rich food culture",
    description:
      "Celebrating the variety and familiar flavours of Nigerian cuisine.",
  },
  {
    icon: Sparkles,
    title: "A satisfying experience",
    description:
      "Bringing together delicious meals and an enjoyable food experience.",
  },
];

function AboutSection() {
  return (
    <section id="about" className="overflow-hidden bg-orange-50 px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=85"
            alt="A freshly prepared meal"
            className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-xl"
            loading="lazy"
          />

          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white p-5 shadow-xl sm:-right-6">
            <p className="text-2xl font-extrabold text-orange-600">MP</p>
            <p className="text-xs font-semibold text-gray-500">
              Kitchen
            </p>
          </div>
        </div>

        <div>
          <p className="font-bold uppercase tracking-[0.2em] text-orange-600">
            About us
          </p>

          <h2 className="heading-font mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Good food brings people together.
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            At MP Kitchen, food is at the heart of the experience.
            Discover a variety of meals inspired by the rich flavours
            of Nigerian cuisine.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            From satisfying everyday meals to delicious sides and
            proteins, there's something to explore.
          </p>

          <div className="mt-8 grid gap-6">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div key={value.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-orange-600 shadow-sm">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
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
