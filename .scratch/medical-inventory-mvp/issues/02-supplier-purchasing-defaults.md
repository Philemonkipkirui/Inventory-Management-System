# 02: Decide supplier-specific purchasing defaults

Type: grilling

Status: resolved

Blocked by: 01

## Question

Beyond each supplier's item code and purchase-unit conversion, should a supplier-product listing retain defaults such as a preferred supplier, buying price, minimum order quantity, or lead time, or should those values exist only on each purchase order?

## Answer

- A Supplier Product Listing represents one Supplier's offer of one orderable pack of a Product. One Supplier may have multiple listings for different packs of the same Product.
- The listing stores the Supplier's item code and the pack-to-Stock-Unit conversion. An active Supplier item code must identify only one listing for that Supplier; codes need not be unique across different Suppliers.
- Buying price and currency are recorded on each Purchase Order, not maintained as a separate listing default. The MVP does not store MOQ, supplier lead-time defaults, or preferred-supplier rankings; the buyer chooses a Supplier Product Listing for each Purchase Order.
- Each Purchase Order line preserves the selected listing and conversion so existing orders and Receipts do not change if listing data changes later.
- Retire a discontinued or materially changed pack by deactivating its listing and creating a replacement, preserving historical Purchase Order references.