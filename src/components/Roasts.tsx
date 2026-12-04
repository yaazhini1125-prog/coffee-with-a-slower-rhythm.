import { Flame, Leaf, Mountain } from 'lucide-react';

const roasts = [
  {
    name: 'Dawn Patrol',
    origin: 'Huila, Colombia',
    notes: 'Milk chocolate · Red apple · Cane sugar',
    roast: 'Medium',
    icon: Flame,
    img: 'https://images.pexels.com/photos/9623570/pexels-photo-9623570.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Old Growth',
    origin: 'Yirgacheffe, Ethiopia',
    notes: 'Bergamot · Peach · Honeysuckle',
    roast: 'Light',
    icon: Leaf,
    img: 'https://images.pexels.com/photos/37540270/pexels-photo-37540270.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Summit Blend',
    origin: 'Antigua, Guatemala',
    notes: 'Dark cocoa · Toasted almond · Smoke',
    roast: 'Dark',
    icon: Mountain,
    img: 'https://images.pexels.com/photos/37481130/pexels-photo-37481130.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export default function Roasts() {
  return (
    <section id="roasts" className="bg-espresso-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember-400">
            The Roasts
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-cream-50 sm:text-5xl">
            Three coffees. Zero compromise.
          </h2>
          <p className="mt-5 leading-relaxed text-cream-200/80">
            Every roast is taste-tested mid-run by two people. If it is not better than last week's
            batch, it does not ship.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {roasts.map((r) => (
            <article
              key={r.name}
              className="reveal group overflow-hidden rounded-2xl bg-espresso-800 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={r.img}
                  alt={`${r.name} roast`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1 text-xs font-semibold text-espresso-800">
                  {r.roast} roast
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2">
                  <r.icon className="h-4 w-4 text-ember-400" />
                  <h3 className="font-display text-xl font-semibold text-cream-50">{r.name}</h3>
                </div>
                <p className="mt-1 text-sm text-ember-400">{r.origin}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream-200/75">{r.notes}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
