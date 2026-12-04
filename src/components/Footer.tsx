import { Coffee, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-espresso-900 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2 text-cream-50">
          <Coffee className="h-5 w-5 text-ember-400" strokeWidth={2.2} />
          <span className="font-display text-lg font-semibold">Ember &amp; Oak</span>
        </div>

        <p className="text-sm text-cream-200/60">
          © 2026 Ember &amp; Oak Roastery. Roasted slowly, shipped fast.
        </p>

        <div className="flex gap-4">
          {[
            { icon: Instagram, label: 'Instagram' },
            { icon: Twitter, label: 'Twitter' },
            { icon: Youtube, label: 'YouTube' },
          ].map((s) => (
            <a
              key={s.label}
              href="#top"
              aria-label={s.label}
              className="rounded-full p-2 text-cream-200/70 transition-colors hover:bg-espresso-800 hover:text-ember-400"
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
