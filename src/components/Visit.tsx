import { CheckCircle2, Loader2, MapPin, Send, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputCls =
  'w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-3 text-espresso-900 placeholder:text-espresso-400 outline-none transition focus:border-ember-500 focus:ring-2 focus:ring-ember-500/30';

export default function Visit() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMsg('Please fill in every field.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    const { error } = await supabase
      .from('contact_messages')
      .insert({ name, email, message });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong sending your message. Please try again.');
      return;
    }

    setStatus('sent');
    form.reset();
  }

  return (
    <section id="visit" className="bg-cream-100 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.2em] text-ember-600">
            Visit &amp; Say Hello
          </p>
          <h2 className="reveal mt-4 font-display text-4xl font-semibold leading-tight text-espresso-900 sm:text-5xl">
            The roastery doors are open.
          </h2>
          <p className="reveal mt-6 max-w-md leading-relaxed text-espresso-600">
            Come for a cupping on Saturday mornings, or just walk in for a pour-over while the
            roaster is running. First coffee is on us.
          </p>

          <div className="reveal mt-10 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ember-500" />
              <p className="text-espresso-700">
                <span className="font-semibold">48 Foundry Lane</span>
                <br />
                Roastery and tasting bar, open Tue–Sun 8am–4pm
              </p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-500" />
              <p className="text-espresso-700">
                Public cupping every Saturday at 10am — no booking needed, just show up.
              </p>
            </div>
          </div>
        </div>

        <div className="reveal rounded-3xl bg-cream-50 p-8 shadow-sm ring-1 ring-cream-200 sm:p-10">
          {status === 'sent' ? (
            <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-sage-500" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-espresso-900">
                Message received
              </h3>
              <p className="mt-2 max-w-sm text-espresso-600">
                Thanks for reaching out — we read everything and usually reply within a day.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-6 text-sm font-semibold text-ember-600 hover:text-ember-500"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h3 className="font-display text-2xl font-semibold text-espresso-900">
                Drop us a line
              </h3>
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-espresso-700">
                  Name
                </label>
                <input id="name" name="name" type="text" className={inputCls} placeholder="Jane Doe" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-espresso-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={inputCls}
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-espresso-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={`${inputCls} resize-none`}
                  placeholder="Wholesale, cuppings, or just saying hi..."
                />
              </div>

              {status === 'error' && (
                <p className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  <TriangleAlert className="h-4 w-4 shrink-0" />
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-espresso-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-espresso-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
