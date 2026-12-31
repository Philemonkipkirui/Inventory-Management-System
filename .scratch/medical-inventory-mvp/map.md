# Medical Inventory MVP: Decision Map

## Destination

An approved, build-ready MVP spec and first implementation tickets for one business selling medical equipment and consumables, starting with purchasing, receiving, and available stock.

## Notes

- This is a planning map; resolve decisions, not implementation work.
- Use the root `GLOSSARY.md` and relevant ADRs when they exist.
- The MVP starts with one business and one stock location.
- Purchasing is manual: users maintain suppliers and purchase orders, then mark orders sent outside the system.
- Purchase orders may be received in multiple deliveries. Confirmed accepted quantities become available stock.
- Product catalog and tracking invariants are captured in the resolved decision below.
- Purchase units convert to a product's stock unit per supplier-product listing.
- Record purchase price and currency on purchase orders; accounting, landed cost, and inventory valuation are not part of this milestone.
- Record overages with a reason; keep ordered and received quantities distinct. Damaged quantity is received but unavailable. Reject substitute deliveries and lots expired on arrival, recording the mismatch and leaving the ordered quantity outstanding.
- Posted receipt corrections preserve history and use linked, audited corrections.
- The business uses opening-stock CSV import, one operational User role with a designated Account Manager for access management, and manual purchasing without reorder automation.
- Build and run the MVP locally before considering server hosting; hosted deployment is deferred until the local MVP is working.
- Detailed Kenyan-law policy analysis is outside the current MVP planning scope; do not claim compliance or assume legal requirements are settled.

## Decisions so far

- [Define product catalog identifiers and tracking invariants](issues/01-product-catalog-identifiers.md): Required Product identity fields, external-code/serial/Lot uniqueness, tracking-change limits, and historical correction rules are settled.
- [Decide supplier-specific purchasing defaults](issues/02-supplier-purchasing-defaults.md): Supplier listings represent orderable packs; PO prices remain authoritative, and listing changes preserve historical order conversions.
- [Define purchase order lifecycle and change rules](issues/03-purchase-order-lifecycle.md): Draft, Open, and Closed behavior is settled, including manual closure reasons and audited amendments to unreceived quantities.
- [Define receipt variance and substitute rules](issues/04-receipt-variance-rules.md): Overages are reasoned, damaged quantity remains unavailable, substitutes and expired-on-arrival lots are rejected, and outstanding PO quantities remain explicit.
- [Define opening-stock CSV import behavior](issues/05-opening-stock-import.md): Existing Products only; fixed universal template, validation preview, all-or-nothing one-time post, and audited post-import corrections.
- [Define user onboarding and audit requirements](issues/06-user-onboarding-and-audit.md): Individual invite-only accounts, Account Manager access lifecycle, preserved identity, and append-only read-only business audit history are settled.
- [Choose the MVP application platform](issues/07-application-platform.md): The first milestone is a localhost-only React/FastAPI/PostgreSQL development setup via Docker Compose; hosting, LAN access, MFA policy, and detailed legal analysis are deferred.
- [Define Stock Unit quantity precision](issues/08-stock-unit-quantity-precision.md): Countable units remain whole; measurable units use three decimal places with line-level half-up rounding for supplier conversions.

## Not yet specified


## Out of scope

- Customer sales and fulfillment workflows.
- Multiple stock locations in the first milestone.
- Supplier-system integrations and automated reorder suggestions or purchase orders.
- Cycle counts and general stock adjustments beyond linked receipt corrections.
- Accounting, landed-cost processing, and inventory valuation.
- Detailed Kenyan-law policy analysis for the local MVP; deferred rather than treated as satisfied.
- Managed-cloud/vendor selection before the local MVP is working.
- [Research Kenya data-protection constraints](issues/09-kenya-data-protection-research.md): deferred because detailed Kenyan-law policy analysis is outside this MVP's scope.
- [Research managed-cloud options for the MVP](issues/10-managed-cloud-options-research.md): deferred until the local MVP is working.