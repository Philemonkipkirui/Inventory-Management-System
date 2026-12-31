# 06: Define user onboarding and audit requirements

Type: grilling

Status: resolved

Blocked by: None (can start immediately)

## Question

How are named users created and maintained, and which purchasing, receiving, and correction events must record the acting user and change history for the MVP's single operational role?

## Answer

- Every operator has an individual named User account and the same operational permissions. There is no shared team account or public self-signup.
- An owner-controlled setup creates the first Account Manager; no shared default account is provided. The authentication mechanism is left to the application-platform decision.
- The Account Manager alone can invite and deactivate Users. Invitations use a unique email address, a single-use link, and a seven-day expiry. The Account Manager can revoke or resend an invitation. Sent, accepted, expired, and revoked invitation events are audited.
- The Account Manager can transfer the designation to another active User, and the transfer is audited. A sole Account Manager must transfer the designation before deactivation. If no Account Manager can sign in, access recovery is an out-of-band business-owner/support procedure.
- Deactivating a User blocks sign-in and promptly revokes active sessions. The User identity is retained so historical actions remain attributable.
- Business Audit Entries cover business-record creation, edits, deactivation, and state transitions for Products, Suppliers, Supplier Product Listings, Purchase Orders, Receipts, Users, and Opening Stock, along with stock-affecting corrections and rejected receipt attempts/mismatches.
- Each Business Audit Entry identifies the acting User, timestamp, affected record, action, field-level before/after values, and a reason when the workflow requires one. Audit history is append-only and cannot be edited or deleted by application Users.
- All active Users can inspect relevant audit history read-only. Retain entries while the business account exists; do not assert a jurisdiction-specific retention period.
- Ordinary page views and sign-in attempts are not part of business audit history; authentication events belong to platform security logs.