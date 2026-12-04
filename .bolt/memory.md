# Project memory

## Product intent & audience

- Current site: "Ember & Oak," a fictional small-batch artisan coffee roastery landing page (chosen as default; topic not user-specified — user may replace it).
- Audience: coffee consumers; site goals include showcasing roasts, telling the brand story, and capturing contact/visit inquiries.

## Brand personality & voice

- Premium, warm, handcrafted feel; storytelling tone ("small-batch," "the craft").

## Visual design & UX direction

- Palette: warm cream/espresso/ember tones; dark section backgrounds for roast cards.
- Typography: serif headings paired with clean body text.
- Real photography throughout (hero, roasts, process, visit).
- Layout: single-page landing with sections — hero (full-screen photo, tagline, two CTAs), story w/ stats + floating badge, three roast cards (photos, origins, tasting notes), three-step process beside large image, visit info + contact form, footer.
- Interactions: sticky header that becomes solid on scroll; mobile menu; scroll-triggered fade-in section animations; contact form shows confirmation after submit.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias for imports; avoid extra UI/icon packages.
- Contact form is functional: submissions persisted to a database table; confirmation message shown on success.
- Build and type checks pass.

## Open questions & assumptions

- Coffee roastery is a placeholder assumption — user hasn't confirmed the actual topic; offer to rebuild around a different subject.
- No real business data: names, stats, roast details, and photos are illustrative/fictional.
- Form backend persistence behavior (storage location, notification needs) not yet specified by user.