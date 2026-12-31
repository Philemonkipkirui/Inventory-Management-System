# 19: Receive partial deliveries and update Available Stock

**What to build:** A receiver can post one or more valid partial deliveries against an Open Purchase Order, capture required tracking details, and see accepted quantities reflected in Available Stock while the order remains open.

**Blocked by:** 17 - Import Opening Stock and view stock; 18 - Create and send Purchase Orders

**Status:** ready-for-agent

- [ ] A receiver can create multiple Receipts against an Open Purchase Order using whole pack quantities and its saved Supplier Product Listing conversions.
- [ ] Receipt lines capture the Serial Number, Lot, Issuer, and expiry details required by the Product's tracking mode.
- [ ] A partial Receipt leaves the unreceived ordered quantity outstanding and the Purchase Order Open.
- [ ] Confirming a valid Receipt makes its accepted quantity Available Stock and updates the Product's visible stock details.
- [ ] Measurable pack conversions multiply at full precision and round once per transaction line to three decimals using half-up; countable results remain whole.
- [ ] Receipts and stock changes create Business Audit Entries visible to active Users.