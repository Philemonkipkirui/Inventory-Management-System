# 22: Correct posted Receipts

**What to build:** An active User can correct a posted Receipt through a linked, auditable correction while preserving the original Receipt and making the corrected stock state visible.

**Blocked by:** 19 - Receive partial deliveries and update Available Stock

**Status:** ready-for-agent

- [ ] A posted Receipt is never silently overwritten or deleted; a correction links to the original Receipt and records the reason, actor, and time.
- [ ] The correction updates Available Stock and relevant Serial Number/Lot details while retaining the original Receipt and correction history.
- [ ] Active Users can inspect the Receipt and its linked correction history read-only.
- [ ] The correction creates Business Audit Entries and preserves the Product's tracking and Stock Unit invariants.