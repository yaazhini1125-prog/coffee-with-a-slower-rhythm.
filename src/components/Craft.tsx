const STEPS = [
  {
    n: '01',
    title: 'Sourced by relationship, not by price',
    body: 'We visit every farm we buy from. Contracts are signed a full harvest ahead so farmers can plan, not gamble.',
  },
  {
    n: '02',
    title: 'Roasted in 6-kilo batches',
    body: 'Small drums mean every bean gets equal heat and a human ear decides when the first crack is done.',
  },
  {
    n: '03',
    title: 'Cupped, graded, shipped in 48 hours',
    body: 'Each batch is cupped against a reference sample. Bags leave the roastery within two days, never later.',
  },
];

const PROCESS_IMG =
  'https://images.pexels.com/photos/31890558/pexels-photo-31890558.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function Craft() {
  return (
    <section id="craft" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.2em] text-ember-600">
            The Craft
          </p>
          <h2 className="reveal mt-4 font-display text-4xl font-semibold leading-tight text-espresso-900 sm:text-5xl">
            Slow is not a marketing word here.
          </h2>
          <div className="mt-12 space-y-10">
            {STEPS.map((s) => (
              <div key={s.n} className="reveal flex gap-6">
                <span className="font-display text-2xl font-semibold text-ember-500">{s.n}</span>
                <div>
                  <h3 className="font-semibold text-espresso-900">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-espresso-600">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal">
          <img
            src={PROCESS_IMG}
            alt="Roaster operator tending the machine"
            className="aspect-[3/4] w-full rounded-3xl object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
