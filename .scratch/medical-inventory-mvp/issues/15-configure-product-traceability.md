# 15: Configure serial and Lot traceability

**What to build:** An operator can configure a Product for quantity-only, Serial Number, Lot with expiry, or combined Serial Number and Lot tracking, and the system enforces the corresponding identity rules.

**Blocked by:** 14 - Manage Product identity and catalog

**Status:** ready-for-agent

- [ ] Operators can configure each Product for one of the four agreed tracking modes.
- [ ] A Serial Number identifies at most one unit of the same Product; Serial Number-tracked Products use a Countable Stock Unit with exactly one unit per Serial Number.
- [ ] A Lot is identified by Product, Issuer, and lot code, and every Lot requires an expiry date.
- [ ] Serial-plus-Lot Products can associate distinct Serial Numbers with the same Lot only when the Lot identity and expiry are consistent.
- [ ] Tracking mode can change only when the Product has no on-hand stock and no open Purchase Order quantities; the change is audited and does not rewrite prior Receipt history.
- [ ] Corrections to Serial Number, Lot code, or expiry preserve prior values and record actor, time, and reason.