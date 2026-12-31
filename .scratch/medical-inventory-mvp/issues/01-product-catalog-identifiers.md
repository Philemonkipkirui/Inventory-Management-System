# 01: Define product catalog identifiers and tracking invariants

Type: grilling

Status: resolved

Blocked by: None (can start immediately)

## Question

Which product identifiers and catalog attributes are required for the MVP, and what uniqueness and correction rules apply to serial numbers and lot identifiers within the business?

## Answer

- Every Product requires a unique internal SKU, a name, a type (medical equipment or consumable), and a Stock Unit. Manufacturer, model, description, and external identifiers are optional.
- External identifiers are attached to the Product, can include multiple typed codes, and are unique among active Products by code type and Issuer. They identify the Product, not a particular package size. Supplier item codes remain on the Supplier Product Listing.
- An Issuer is the manufacturer or other organization assigning the external code or Lot code, not the Supplier.
- A Serial Number is unique within its Product; the same serial text may be used for a different Product.
- A Lot is identified by its Product, Issuer, and lot code. Every tracked Lot requires an expiry date. A Product may be tracked by serial number and Lot together.
- Tracking configuration may change only when the Product has no on-hand stock and no open purchase-order quantities; the change is recorded without rewriting prior receipt history.
- Corrections to a Product SKU, Serial Number, Lot code, or expiry preserve the prior value and record the actor, time, and reason.
- A Product with purchase or stock history cannot be deleted; it is deactivated instead.