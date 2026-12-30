# What a review looks for

The standard for every code review here: the automatic one on each pull request (`.github/workflows/claude-review.yml`), one
session checking another's, and `/code-review`. The rules come from `docs/answerd-spec.md`, `README.md` and
`marketing-site/README.md`; this page says which breaches count.

## Report

Real defects only, each with the input or state that breaks it:

- **The AI desk:** a price outside the business's listed range, a job booked outside its service area, the owner's own number
  given out, a message, call or booking the desk made without saying so, an emergency (gas, danger to life, power cut) that
  gets anything before the safety line, or a booking at all.
- **Money:** a business asked to pay before 10 enquiries and day 60; a plan or price that differs between the prototype, the
  website and the spec (listing free, AI desk £49, Featured £29 a month, ex VAT, 14-day trial).
- **Live against mock:** production pointed at the staging API; `NEXT_PUBLIC_ANSWERD_API_URL` set anywhere but the two
  repository variables; a mock flow (claim, sign-in, billing, review) that looks real and does not say it is a prototype.
- **Google results:** one written to the store, to a cached or prerendered page, or shown without "Powered by Google".
- **Security:** a secret or a token in code, a log or the browser bundle; `/api/answerd` forwarding anything but `/v1/*`;
  `/contact` relaying without its same-origin check, its limits or its signature; a workflow expression pasted into a script.
- **Admin:** a write without a reason or without its audit line; a role that can do more than its row in the README.
- **Consent:** the chat widget or analytics loaded before the visitor allowed that kind of cookie.
- **Wrong results:** a time worked out in the browser's zone instead of London's; the demo clock passed by with `Date.now()`; a
  change on one surface that does not show on the others; prices kept in anything but whole pence.
- **The website:** importing from the prototype; an empty category and area combination that is indexable or in the sitemap.
- **Words people read:** invented testimonials, figures or cover; a promise the code does not keep.
- **Accessibility:** teal or amber text on white, a target under 44 px, an icon button without a label, a status shown by
  colour alone.
- **Tests:** one that would not catch the bug the change fixes, that needs the staging API to hold an exact count, or that
  depends on another test's data. A new screen without its line in `lib/screens.ts`.

Not style, naming, praise or a retelling of the diff. A finding you cannot give a failing case for is a question.

## Severity

- **P1**, must be fixed before the merge: a wrong result, lost data, a security gap, or a broken rule above.
- **P2**, should be fixed: real, but limited in reach.

## Not reviewed

Made by a tool, checked by its own test, or for reference only. The review lists what it left out.

- `**/pnpm-lock.yaml`
- `docs/screens/**`
- `COVERAGE.md`
- `**/*.svg`
