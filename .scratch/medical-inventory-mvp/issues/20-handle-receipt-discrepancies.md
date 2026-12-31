# 20: Handle receipt discrepancies

**What to build:** A receiver can record delivery discrepancies without silently altering the Purchase Order or making unusable, substituted, or expired stock available.

**Blocked by:** 19 - Receive partial deliveries and update Available Stock

**Status:** ready-for-agent

- [ ] An over-delivery can be recorded with a reason; the Purchase Order ordered quantity remains unchanged and accepted excess becomes Available Stock.
- [ ] Damaged quantity is recorded as physically received separately from accepted quantity, with a reason, and remains unavailable.
- [ ] A Substitute Delivery is rejected, recorded as a mismatch, and does not add the substitute Product to stock; the ordered quantity remains outstanding.
- [ ] A Lot already expired on arrival is rejected and not posted as received; its corresponding ordered quantity remains outstanding.
- [ ] Return-to-Supplier and disposal actions for damaged stock are not introduced.
- [ ] Accepted and rejected discrepancy outcomes create the appropriate Business Audit Entries.