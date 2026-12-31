# 04: Define receipt variance and substitute rules

Type: grilling

Status: resolved

Blocked by: 03

## Question

When a delivery is short, over, damaged, or contains a substitute product, what must the receiver record, what happens to the outstanding purchase-order quantity, and which cases require authorization before stock becomes available?

## Answer

- A short delivery records the quantity actually received; the unreceived ordered quantity remains outstanding on the Open Purchase Order for a later Receipt or explicit cancellation.
- An over-delivery may be recorded with a reason. The Purchase Order's ordered quantity is not silently changed; accepted excess quantity becomes Available Stock.
- Damaged units are recorded as physically received separately from accepted quantity, with a reason. Damaged quantity is unavailable. Supplier returns and disposal are outside the MVP.
- A Substitute Delivery is rejected. Record the mismatch on the receipt attempt; do not add the substitute Product to stock, and leave the ordered Product quantity outstanding on the Purchase Order.
- A Lot that is already expired on arrival is rejected and not posted as received; the corresponding Purchase Order quantity remains outstanding.
- Product-specific serial, Lot, and expiry requirements established in the Product catalog decision still apply to accepted stock.