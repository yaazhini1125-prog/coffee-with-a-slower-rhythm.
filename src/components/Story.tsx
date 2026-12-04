const STORY_IMG =
  'https://images.pexels.com/photos/22679455/pexels-photo-22679455.jpeg?auto=compress&cs=tinysrgb&w=1200';

const stats = [
  { value: '12', label: 'Partner farms' },
  { value: '48h', label: 'Roast to ship' },
  { value: '6kg', label: 'Max batch size' },
  { value: '2016', label: 'Founded' },
];

export default function Story() {
  return (
    <section id="story" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal relative">
          <img
            src={STORY_IMG}
            alt="Hands holding freshly roasted coffee beans"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lg"
          />
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-ember-500 px-7 py-5 text-cream-50 shadow-lg sm:block">
            <p className="font-display text-3xl font-semibold">6kg</p>
            <p className="text-sm opacity-90">small batches, always</p>
          </div>
        </div>

        <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.2em] text-ember-600">
            Our Story
          </p>
          <h2 className="reveal mt-4 font-display text-4xl font-semibold leading-tight text-espresso-900 sm:text-5xl">
            Started in a garage. Still roasted by hand.
          </h2>
          <p className="reveal mt-6 leading-relaxed text-espresso-600">
            Ember &amp; Oak began when two friends grew tired of coffee that sat on shelves for
            months. We bought a secondhand roaster, drilled a hole in the garage wall for the
            chimney, and started roasting for neighbors.
          </p>
          <p className="reveal mt-4 leading-relaxed text-espresso-600">
            Ten years later the garage is gone, but the principles are not: we know every farmer by
            name, roast in batches small enough to taste-test mid-run, and never let a bean sit
            longer than two days before it ships.
          </p>

          <dl className="reveal mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl font-semibold text-ember-600">{s.value}</dt>
                <dd className="mt-1 text-sm text-espresso-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
