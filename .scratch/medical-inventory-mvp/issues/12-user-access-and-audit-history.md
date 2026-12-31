# 12: Invite and manage Users with audit history

**What to build:** The Account Manager can invite, transfer, and deactivate named Users, and active Users can inspect an append-only history of those account actions. Invitation and password-reset links are captured locally for development rather than sent externally.

**Blocked by:** 11 - Run locally and bootstrap the Account Manager

**Status:** ready-for-agent

- [ ] The Account Manager can invite a unique email address with a single-use link expiring after seven days, and can resend or revoke a pending invitation.
- [ ] An invitee can activate an individual email/password account and use a password-reset flow through local email capture.
- [ ] The Account Manager can transfer the designation to another active User; the sole Account Manager cannot deactivate themselves before transfer.
- [ ] Deactivating a User blocks sign-in and promptly revokes active sessions while retaining the User identity in historical records.
- [ ] Invitation send/accept/expiry/revocation, User deactivation, and Account Manager transfer create read-only Business Audit Entries with actor, timestamp, affected record, action, field changes, and required reason.
- [ ] Active Users can inspect relevant User lifecycle audit history; application Users cannot edit or delete entries.