# Answerd privacy notice: DRAFT for legal review

> **Status: draft, not published.** Approved to proceed on 3 Dec 2026, but this is not a lawyer's review. The live
> `/privacy` page keeps its placeholder until a qualified reviewer signs this off. Items in `[square brackets]` must be
> filled or confirmed. Notes for the reviewer are in `> Reviewer:` blocks; remove them before publishing.

Last updated: [date of publication]

## 1. Who we are

Answerd is run by Vitalos Technologies [Ltd], a company registered in England and Wales (company number
[number]), registered office [address]. We are the **controller** of the personal data described here.
We are registered with the Information Commissioner's Office (ICO), registration number [ICO number].

Contact us about your data at [privacy contact address] or by post to the address above.

## 2. What this notice covers

The Answerd app, the website at answerd.vitalos.co.uk, the Answerd AI front desk ("the desk") that answers calls and
messages for businesses, and our emails and texts.

Businesses listed on Answerd decide for themselves what they do with the details you send them. They are separate
controllers for that, and their own privacy notices apply.

> Reviewer: confirm the controller/processor split for the desk. Our working view: Answerd is controller for the
> customer's account and platform data; for desk calls and messages handled on a business's behalf, Answerd may be the
> business's processor (needs a data processing agreement in the business terms) or a joint controller.

## 3. What we collect

**You give us**
- Your mobile number (to sign in by text code), and your name if you add it.
- If you sign in with Apple or Google: the name and email address they share with us.
- Messages, booking requests, job details and photos you send to businesses.
- Reviews and replies you post.
- Saved businesses and saved places (for example "Home").
- Your marketing choice and support requests (including through our contact form and chat).

**Businesses give us**
- Business name, address, service area, opening hours, prices, photos and contact details.
- Owner and staff names and mobile numbers.
- Trade credentials and insurance documents they ask us to check (for example Gas Safe, NICEIC or NAPIT
  registration, insurance certificates and, where a business chooses to show it, a DBS check result).

> Reviewer: DBS results are criminal offence data (UK GDPR Article 10). We need an Article 10 condition from
> DPA 2018 Schedule 1 and an appropriate policy document, or we should only record "DBS checked: yes, date" without
> storing the certificate. Engineering recommends the second option.

**Collected when you use Answerd**
- Your approximate location, if you allow it, to show nearby businesses. We don't keep a history of where you've been.
- Calls made through Answerd tracked numbers: the numbers involved (shown masked to the business), time, length and
  outcome.
- **Desk calls are recorded and transcribed.** The desk says it is an AI and that the call is recorded at the start of
  every call. The business sees the recording, transcript and a short summary.
- Device and app details (device type, app version, push notification token) and security logs (sign-in times,
  failed codes) to keep your account safe.
- On the website: essential storage for your cookie choice, and other cookies only if you agree (see our cookie policy).

**From other sources**
- Public company information from Companies House, and public map data from OpenStreetMap and Google, to build
  business listings before a business claims them.

## 4. How we use it, and our lawful bases

| Purpose | Lawful basis (UK GDPR Art. 6) |
| --- | --- |
| Create and run your account; sign you in | Contract |
| Connect your calls, messages and bookings with businesses | Contract |
| Run the AI desk for a business (answer, record, transcribe, summarise) | Contract with the business; legitimate interests in giving callers a reply out of hours [Reviewer: confirm] |
| Show only reviews from real bookings or calls, and moderate content | Legitimate interests (trustworthy reviews) |
| Verify business credentials | Legitimate interests (protecting customers); Article 10 condition for any DBS data |
| Keep Answerd secure, prevent fraud and abuse | Legitimate interests; legal obligation where it applies |
| Service messages (codes, booking updates, security notices) | Contract |
| Marketing emails and texts | Consent, which you can withdraw at any time in Account > Privacy and data |
| Improve Answerd using usage statistics | Legitimate interests, or consent for non-essential cookies |
| Meet legal, tax and accounting duties | Legal obligation |

We don't use your data to make decisions about you that have legal or similarly significant effects without a person
involved.

## 5. The AI front desk

The desk uses a large language model to understand callers and write replies. Call audio and messages are processed by
our AI and telephony providers (see section 6) only to provide the desk. They are not used to train those providers'
models. [Reviewer: confirm against the providers' current terms.] The desk never invents a price outside the business's
listed ranges, never shares the owner's personal number, and every action it takes can be reversed by the business.

## 6. Who we share it with

- **Businesses you contact or book**: your name, the number or channel you used, your messages and booking details.
- **Service providers who process data for us**, under contract:
  - cloud hosting and email: Amazon Web Services [region: confirm, expected London];
  - database: Supabase [region: confirm];
  - website hosting and security: Cloudflare;
  - text messages and phone calls: Twilio;
  - AI for the desk: Anthropic;
  - payments: Stripe (businesses' subscriptions; card details go to Stripe, never to us);
  - maps and places: Google Maps Platform;
  - push notifications: Expo, Apple and Google;
  - chat assistant on the website: Askbridge (run by Vitalos).
- **Others** when the law requires it, or to protect people from harm or fraud, or if Answerd is sold or reorganised.

We never sell your personal data.

## 7. International transfers

Some providers above are based in, or can access data from, the United States or elsewhere outside the UK. Where they
do, we rely on the UK Extension to the EU-US Data Privacy Framework where the provider is certified, or the ICO's
International Data Transfer Addendum to the EU standard contractual clauses. [Reviewer: confirm per provider.]

## 8. How long we keep it

| Data | Kept for |
| --- | --- |
| Account | Until you delete it; then deleted within 30 days, except what section 8's other rows say |
| Messages and bookings | [2 years] after the last activity, so businesses and customers can resolve disputes |
| Desk call recordings | [90 days]; transcripts and summaries [2 years] |
| Call records (no audio) | [2 years] |
| Reviews | While the listing exists, unless removed; anonymised if you delete your account |
| Credential documents | Until replaced or the business leaves, plus [6 months] |
| Security logs | [12 months] |
| Payment and invoice records | 6 years (tax law) |

> Reviewer: bracketed periods are engineering proposals. The backend must enforce whatever is agreed.

## 9. Your rights

You can ask us to give you a copy of your data, correct it, delete it, restrict or object to how we use it, or move it
to another service. You can download your data and delete your account yourself in Account > Privacy and data. Where we
rely on consent you can withdraw it at any time. We reply within one month.

You can complain to the Information Commissioner's Office at ico.org.uk or on 0303 123 1113. We'd like the chance to
put things right first, so please contact us.

## 10. Children

Answerd is for people aged 18 and over. [Reviewer: confirm minimum age; 18 suits bookings and payments.]

## 11. Changes

We'll post changes here and update the date at the top. If a change matters, we'll tell you in the app or by email
first.
