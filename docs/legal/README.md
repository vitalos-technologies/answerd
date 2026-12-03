# Legal drafts

Drafts for the W-22 legal pages. **None of this is published.** The website's `/privacy`, `/terms` and `/cookies`
pages keep their placeholder text until a qualified reviewer signs off the wording (owner decision, 3 Dec 2026).

| File | Becomes | State |
| --- | --- | --- |
| `privacy-notice-draft.md` | `marketing-site/app/privacy/page.tsx`, app C-43 link | Draft, awaiting legal review |
| `terms-draft.md` | `marketing-site/app/terms/page.tsx`, app C-05 link | Draft, awaiting legal review |
| `ico-registration.md` | ICO data protection fee | Steps for the owner |

## Publishing, once reviewed

1. Reviewer returns the signed-off wording (bracketed items filled, reviewer notes removed).
2. A session ports the text into the page files above, sets the `updated` date on `LegalPage`, and removes
   "Placeholder" from each page's meta description.
3. The mobile app's links point at the same URLs, so no app release is needed.

Still to draft: business terms (subscription, AI desk, data processing agreement), and the cookie policy's analytics
provider once one is chosen.
