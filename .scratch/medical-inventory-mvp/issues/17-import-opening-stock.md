# 17: Import Opening Stock and view stock

**What to build:** An operator can load usable starting inventory for existing Products through a fixed CSV template, review the complete result, post it once before stock movements, and inspect resulting Available Stock.

**Blocked by:** 15 - Configure serial and Lot traceability

**Status:** ready-for-agent

- [ ] The application provides a fixed downloadable UTF-8 CSV template with SKU, quantity, Serial Number, Lot code, Issuer, and ISO YYYY-MM-DD expiry columns.
- [ ] The import accepts only existing active Products and uses the Product's Stock Unit; it never creates or updates catalog records.
- [ ] Rows match tracking mode: one quantity-only row per Product, one row per serialized unit, one row per Lot for Lot-only Products, and one row per serialized unit for serial-plus-Lot Products.
- [ ] Quantities are positive; Countable quantities are whole, Measurable quantities have at most three decimals, and Serial Number rows represent exactly one unit.
- [ ] Unknown/inactive SKUs, tracking mismatches, invalid or excess-precision quantities, duplicate identities, damaged stock, and already-expired Lots are rejected with row-level feedback; a Lot expiring today or later is accepted.
- [ ] Preview shows row errors/warnings and totals by Product, tracking mode, and Stock Unit. No rows post unless all are valid and a User explicitly confirms; posting is all-or-nothing.
- [ ] Only one successful Opening Stock import is allowed and only before any stock-affecting activity; failed previews can be corrected and retried.
- [ ] Posted Opening Stock is immutable, audited, and visible in Available Stock by Product and relevant tracking details; later corrections use separate audited stock corrections.