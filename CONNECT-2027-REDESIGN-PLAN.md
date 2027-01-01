# CONNECT 2027 – Redesign & Monetization Blueprint

**Status:** planning baseline committed on an isolated branch; production `main` is unchanged.  
**Branch:** `connect-2027-redesign`  
**Product:** CONNECT by AKPROMEDIA

## Product direction
A polished, inclusive social discovery experience built around clearly identified AI personas, optional creator participation, stories, and transparent premium features. The experience should invite users in without misleading them about whether a profile is AI-generated or operated by a real creator.

## Visual system
- Keep the existing dark foundation with restrained gold details and clear red rectangular primary actions.
- Remove the currently disliked family/group-style background from the home discovery backdrop; make the first visual focus one attractive adult woman persona, with a warm, natural, editorial presentation.
- Use varied adult women and men across the wider product: different ages (18+), body types, styles, ethnic backgrounds, and everyday environments. Avoid reducing characters to stereotypes or presenting poverty/vulnerability as a sexual sales tactic.
- Adult-oriented visuals may be sensual and fashion/editorial in tone (short skirts, crop tops, tasteful lingerie styling) but remain non-explicit. Use original/licensed assets and document rights.
- Every page gets a background and layout appropriate to its own content; do not apply one global wallpaper everywhere.
- Avoid excessive scroll. Scroll only where content genuinely needs it: persona gallery, story catalogue, and long story reading. Keep landing, profile overview, and checkout focused.
- Preserve the existing responsive header/navigation and current functional routes unless a separately reviewed change is necessary.

## Page map
1. **Home / discovery:** persona-led hero; immediate human focal point; concise calls to action; no distracting unrelated background.
2. **Persona gallery:** large portraits, clear AI/real-creator labels, filters and optional random selection.
3. **Persona profile:** large presentation first; save/bookmark, chat, voice, and (later) video actions. Tapping a portrait must not immediately launch a chat.
4. **CONNECT Stories:** dedicated catalogue page; story cards; focused reading view with scroll only for long text; sponsorship slots clearly labelled as advertising.
5. **Adult Premium:** separate opt-in 18+ area with age/eligibility controls, clear previews and accurate content descriptions.
6. **Creator area:** onboarding, consent and identity/age verification, creator dashboard, earnings ledger, payout history, moderation and reporting.
7. **Voice/video:** later phase after cost, safety, provider and policy review.

## Commercial model – hypotheses to validate
- Adult Premium: proposed €9.99/month; not final until payment provider and applicable platform rules are checked.
- Story pack: proposed €4.99 one-off test; show exact contents before purchase.
- Creator revenue share: proposed 50% of a clearly defined distributable amount for eligible creator-generated revenue. Contracts must define deductions, refunds, chargebacks, taxes, attribution, payout threshold and timing. Do not promise 50% of gross revenue until the accounting basis is settled.
- Ads: only providers and direct advertisers whose policies permit the relevant content category. Clearly label sponsored placements; no misleading claims or disguised ads.

## AI and real creator separation
- AI personas must be visibly labelled as fictional AI characters. Do not imply that an AI persona is a real woman, is personally waiting at a hotel, or has physically met the user.
- Real creators are separate accounts with informed consent, rights to their likeness/content, identity and age checks, clear compensation terms, moderation and withdrawal/reporting processes.
- All romantic/adult scenarios involve fictional consenting adults. No minors or youth-coded characters in adult areas.

## Technical implementation order
1. Inventory all existing routes, assets, Supabase tables, Edge Functions, auth and payment-related code.
2. Create and review a backup/rollback plan; do not alter or delete existing user, message, wallet, coin or registration data.
3. Produce a visual prototype for Home and the page-specific backgrounds on this branch.
4. Implement persona data model and gallery/profile experience.
5. Build Stories catalogue and reading view.
6. Add 18+ access checks and payment entitlement only after provider approval and security review.
7. Add creator onboarding, earnings ledger and payout workflow.
8. Add ad integrations only after provider policy checks.
9. Add voice/video only after cost, privacy, moderation and provider review.
10. Test mobile layouts, navigation, auth, data isolation, payments, cancellations, refunds and accessibility.

## Non-negotiable safeguards
- No production deployment from this branch without explicit review and approval.
- No changes to Supabase schema or data until the current schema and dependencies have been inspected and a migration/rollback plan is approved.
- Never store payment card data directly; use a compliant payment provider.
- Server-side entitlement verification; never unlock Premium based only on client-side state.
- GDPR/privacy notices, consumer cancellation/refund information, age protection, moderation and provider/platform policy review before launch.

## Current repository observations
- `index.html` contains a hero photo and a separate home discovery backdrop image. These are the first visual targets for the redesign.
- `magazin-preview.html` is an existing visual concept and should be reviewed as a reference, not blindly copied into production.
- `vormerken.html` redirects to the home page; preserve this behavior until the registration flow is deliberately redesigned.
- Existing Supabase integration is present in `index.html` and `supabase/functions/connect-ai/index.ts`; protect it during visual work.


## Work completed on the isolated redesign branch
- Added a Stories navigation link to the main app.
- Replaced all 15 occurrences of the previously disliked family/group backdrop image with an adult portrait-style editorial image; the primary home discovery backdrop now uses a separate portrait image and a more focused overlay.
- Added `stories.html`, a responsive Stories reading prototype with three fictional romantic story samples, a focused scrollable reader, and a clearly marked inactive sponsor placeholder.
- These are prototype visuals and sample copy only. The external Unsplash images are temporary design references; before public launch, replace them with original or appropriately licensed assets and record the rights.
- No production branch deployment, Supabase schema change, user-data migration, payment activation, creator payout, or advertising integration has been performed.


## LIVE FEEDS refinement
- Kept the existing feed data query and post structure, including likes, comments, sharing, upload flow, and live-room placeholder.
- Added a subtle gold-edged editorial finish without replacing the existing feed layout.
- Tapping a feed photo opens a large overlay view; users can close it with the close control, by tapping the backdrop, or with Escape. Keyboard activation is supported on the photo.
- Video controls and existing upload behavior remain unchanged.
- This is a branch-only prototype change; it has not been merged or deployed to production.


## Persona gallery and profile preview
- Added `personas-preview.html` as a standalone branch-only prototype with 20 fictional adult AI character concepts, varied roles/interests and a responsive portrait gallery.
- Added search, women/men filters, and a profile-detail dialog. Every card and detail view clearly identifies the character as fictional AI.
- Preserved the existing `index.html` AI picker, current six names, chat function, Edge Function call, consent and coin handling. The prototype does not alter or connect to live chat, Supabase, accounts or wallets.
- Mia, Sevda, Lena, Aylin, Leon and Emir are marked as the six names already present in the current AI chat code. Andreea and the other 13 are concept drafts only; they are not represented as already integrated.
- Images are temporary Unsplash design references and must be replaced with original or properly licensed assets before public release.
- Branch-only preview; no production deployment or database changes.


## Detailed persona presentation screens
- Expanded the existing gallery's profile dialog into a responsive editorial profile presentation for both women and men.
- Profile view now features a large portrait, name, gender, role, character description, interests and personality summary.
- Added clearly labelled preview actions: save/bookmark, message, voice call and video call. These show an explanatory not-yet-connected message; they do not save data, start chats, or place calls.
- Reused the same profile layout for all 20 character concepts; no live account, AI chat, database, wallet or call provider was changed.
- Remains a branch-only prototype. Production photos must be original or licensed, and each AI character must remain clearly disclosed as fictional.


## Adult Premium access and payment concept
- Added `adult-premium-preview.html` as a standalone branch-only prototype for a separate, optional adult area.
- Included a demo-only 18+ acknowledgement and rules acknowledgement. The page explicitly warns that a checkbox/self-declaration is not a sufficient real age-verification method and does not unlock live content.
- Presented the previously discussed €9.99/month as a proposed, not final, price; subscription duration, renewal, cancellation, tax, withdrawal/refund terms must be settled and disclosed before any sale.
- Documented the intended secure flow: approved age-verification provider; hosted payment checkout; server-verified signed webhooks; server-side entitlement checks; expiry/cancellation/refund/chargeback handling.
- No payment provider, checkout, subscription, age-verification provider, Supabase table, Edge Function, or live app route was connected or changed. No card/ID data is collected. Buttons only display explanatory prototype messages.
- Before implementation: confirm provider acceptance for the exact content and business model; review youth protection/age assurance, GDPR/data minimization, consumer/subscription rules, app-store rules, moderation and complaints; obtain explicit approval before connecting any provider.


## Creator Program / 50% revenue-share concept
- Added `creator-program-preview.html` as a standalone branch-only prototype.
- Presents the proposed 50% share as 50% of a contractually defined distributable amount attributed to a real creator, not 50% of gross turnover.
- Added an interactive example calculator with clearly editable sample income, refunds/chargebacks, payment fees and other contractually agreed deductions. It is illustrative only, not a settlement or payout promise.
- Explains that real creators must be adults and participate voluntarily, with identity/age checks, written consent, content/image/voice rights, contract terms, moderation and a secure payout process.
- Explicitly separates real creators from fictional AI personas: AI characters are not real people and do not receive creator payouts; they remain disclosed as fictional AI.
- No personal data, identity documents, bank details, creator uploads, payment provider, payout integration, Supabase table, Edge Function, or live creator account was connected or changed.
- Before launch: define the precise revenue attribution and deduction basis, reporting period, payout threshold/date, taxes/invoicing, refunds/chargebacks, contract termination and rights; review German/EU legal, tax, privacy, youth-protection, moderation and payment-provider requirements. Obtain explicit approval before any live integration.


## Voice and video call prototype
- Added `voice-video-preview.html` as a standalone branch-only call-interface prototype.
- Demonstrates an incoming call request with explicit accept/decline, plus microphone mute, camera toggle and end-call controls. These controls update demo state only; the page does not request device permissions or access the camera/microphone.
- Clearly labels the sample profile as a fictional AI persona and distinguishes AI personas from real human creators.
- Documents required safeguards for a real service: authenticated users, short-lived server-generated room tokens, no public/static room IDs, explicit consent, block/report controls, no recording by default, moderation, privacy review and provider/cost testing.
- No WebRTC session, calling provider, API, device permission, recording, payment, Supabase schema/data, coin wallet or production route was connected or changed.
- Real calls remain a later implementation phase, subject to provider, privacy, safety, moderation, cost and platform-policy review.

## Payment and AI/API decisions deferred to 20 February 2027
- The user explicitly deferred selection and setup of payment methods/providers (including Google Play, PayPal, bank-account payments and card payments) until 20 February 2027.
- AI model/high-capability AI selection, API provider/content and API payment/cost decisions are also deferred until that date.
- The existing Connect Coin system is to be preserved; no coin rules, balances, transactions or wallet implementation are to be changed as part of this prototype work.
- Until the user gives explicit approval after the 20 February review, do not connect payment providers, configure paid APIs, enable checkout, collect card/bank details, or alter live payment/coin infrastructure.
