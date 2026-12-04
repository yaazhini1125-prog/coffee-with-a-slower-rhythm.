const HERO_IMG =
  'https://images.pexels.com/photos/6280317/pexels-photo-6280317.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <img
        src={HERO_IMG}
        alt="Roaster inspecting freshly roasted coffee beans"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-900/85 via-espresso-900/60 to-espresso-900/25" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-32">
        <p className="reveal reveal-visible mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-ember-400">
          Small-batch roastery — est. 2016
        </p>
        <h1 className="reveal reveal-visible max-w-2xl font-display text-5xl font-semibold leading-[1.1] text-cream-50 sm:text-6xl lg:text-7xl">
          Coffee with a slower rhythm.
        </h1>
        <p className="reveal reveal-visible mt-6 max-w-xl text-lg leading-relaxed text-cream-200">
          We roast tiny batches over oak fire, source directly from twelve family farms, and ship
          beans within 48 hours of the roast. No shortcuts, no stale shelves.
        </p>
        <div className="reveal reveal-visible mt-10 flex flex-wrap gap-4">
          <a
            href="#roasts"
            className="rounded-full bg-ember-500 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-ember-600"
          >
            Explore the Roasts
          </a>
          <a
            href="#visit"
            className="rounded-full border border-cream-200/60 px-7 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-cream-50/10"
          >
            Visit the Roastery
          </a>
        </div>
      </div>
    </section>
  );
}
