# Connect – Audio/Video Call Monetization

Status: agreed initial product rules; implementation pending Daily call integration and a rewarded-ad provider.

## Initial test settings

- Reward: one successfully completed and server-verified rewarded ad unlocks **one additional minute of call duration**.
- Monthly limit: at most **two rewarded ads per user per calendar month**.
- A rewarded minute applies to the member who earned it. A two-person call consumes one minute of call duration for each participant, i.e. two provider participant-minutes.
- The rewarded-ad provider must confirm completion server-side. A client-side button, timer, callback, or self-reported completion must never grant time.
- If the member has no remaining free call allowance or rewarded-ad allowance, show a clear monthly quota message and do not start an ad-funded call.
- On first reaching the exhausted state in a calendar month, grant **10 Connect Coins (10 CC = €0.10)** once per user per month as a courtesy credit. The credit must be recorded in the existing wallet and transaction ledger by trusted server-side logic; never by client-side balance updates.
- The 10 CC gift is separate from call minutes and may be used under the normal Connect Coin rules.
- Paid video calls remain **10 CC (€0.10) per minute per participant**. Both participants are charged individually only after a real connected call is established and duration is authoritatively recorded.

## User-facing German message

„Dein kostenloses Kontingent ist für diesen Monat aufgebraucht. Bitte versuche es nächsten Monat wieder. Als kleines Dankeschön schreiben wir dir 10 CC gut.“

The message must only say that the coins were credited after the server confirms the wallet transaction.

## Resource and cost safeguards

1. Check available monthly free allowance before creating/joining a Daily room.
2. Check rewarded-ad allowance before requesting an ad.
3. Grant exactly one minute only after a valid server-to-server ad completion verification.
4. Do not promise or grant an ad reward if the provider has no ad inventory or reports a failed/incomplete view.
5. When Daily/provider resources are exhausted, stop free call admission; do not let an ad bypass the resource gate.
6. Make monthly limits and reward values configurable so they can be adjusted after observing real usage and costs.
7. Record monthly counts, granted call seconds, Daily participant-minutes, paid call duration, CC charged, ad completions, and courtesy gifts for cost/usage analysis.
8. Enforce idempotency so repeated callbacks cannot grant duplicate minutes or duplicate 10 CC gifts.

## Required before activation

- Daily account/API key and secure Supabase secret configuration.
- Selection and account setup for a rewarded-ad provider that supports server-side verification (SSV or equivalent).
- Server-side call lifecycle: room creation, participant join/consent, connected start/end times, and trusted duration accounting.
- Database tables/functions with RLS and server-only grants for monthly reward entitlements and usage ledger.
- Test with two separate test accounts, including duplicate ad callbacks, month boundary, exhausted Daily resources, call disconnects, and insufficient Coin balances.

## Current implementation state (2 January 2027)

- Connect currently supports sending and accepting audio/video call requests only.
- Accepting a request does not establish an audio/video call yet.
- Daily is not yet integrated; no call minutes are currently granted or charged.
- No rewarded-ad provider or server-side ad verification is connected.
- Therefore these rules are documented as the approved starting configuration, not as a live feature. No users are currently being charged or awarded ad minutes by this plan.
