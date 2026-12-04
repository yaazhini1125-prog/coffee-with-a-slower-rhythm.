import { Coffee, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [
  { href: '#story', label: 'Our Story' },
  { href: '#roasts', label: 'Roasts' },
  { href: '#craft', label: 'The Craft' },
  { href: '#visit', label: 'Visit' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bg = scrolled || open ? 'bg-cream-50/95 shadow-sm backdrop-blur' : 'bg-transparent';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bg}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 text-espresso-900">
          <Coffee className="h-5 w-5 text-ember-500" strokeWidth={2.2} />
          <span className="font-display text-lg font-semibold tracking-tight">Ember &amp; Oak</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-espresso-600 transition-colors hover:text-ember-600"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#visit"
            className="rounded-full bg-espresso-800 px-5 py-2 text-sm font-medium text-cream-50 transition-colors hover:bg-espresso-700"
          >
            Find Us
          </a>
        </nav>

        <button
          className="text-espresso-800 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-cream-200 bg-cream-50 px-6 pb-6 pt-2 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-medium text-espresso-700"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
