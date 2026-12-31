# 05: Define opening-stock CSV import behavior

Type: grilling

Status: resolved

Blocked by: 01

## Question

What CSV template, validation and error-reporting behavior, duplicate handling, and posting/reconciliation steps are required to load the opening product catalog and stock, including configured serial, lot, and expiry details?

## Answer

- Import opening stock only for existing active Products; the CSV does not create or update Product catalog records.
- Provide one fixed downloadable UTF-8 CSV template with fixed headers for SKU, quantity, Serial Number, Lot code, Issuer, and expiry date. Dates use `YYYY-MM-DD`; no custom column mapping is in scope.
- Quantities are expressed in the Product's Stock Unit, not a Supplier purchase pack, and must be positive. Countable Stock Unit quantities are whole numbers; Measurable Stock Unit quantities allow up to three decimal places. Serial-tracked rows use a Countable Stock Unit and represent exactly one unit. Reject direct CSV quantities with excess precision rather than rounding them.
- Rows follow tracking mode: one row per quantity-only Product; one row per serialized unit; one row per Product/Lot/Issuer/expiry for Lot-only Products; and one row per serialized unit for serial-plus-Lot Products. Serial-plus-Lot rows may repeat the same Lot details for distinct serials, with a consistent expiry.
- Import only usable stock. Damaged or already-expired stock cannot be imported as Available Stock; a Lot expiring today or later is accepted.
- Unknown or inactive SKUs, tracking-column mismatches, non-positive quantities, and tracking-aware duplicate identities are errors. Repeated SKU is allowed for distinct serials or Lots. Duplicate serial identity is rejected; Lot-only rows may appear once per Lot identity, and serial-plus-Lot rows may share a Lot only across distinct serials with a consistent expiry. Quantity-only Products have one row per SKU.
- Preview reports row-level errors and warnings and totals by Product, tracking mode, and Stock Unit. No stock is posted unless every row is valid and a user explicitly confirms; posting is all-or-nothing.
- Allow one successful Opening Stock import for the business, only before any stock-affecting activity is posted. Failed previews may be corrected and uploaded again.
- A posted Opening Stock import is immutable and is not a Supplier Receipt. Later corrections are separate audited stock corrections, not edits or a second opening import.