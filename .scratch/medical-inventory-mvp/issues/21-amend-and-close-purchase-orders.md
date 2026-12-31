# 21: Amend and close Purchase Orders

**What to build:** A buyer can amend only the unreceived portion of an Open Purchase Order and manually close it with an explicit reason while preserving received and cancelled quantities.

**Blocked by:** 19 - Receive partial deliveries and update Available Stock

**Status:** ready-for-agent

- [ ] An Open Purchase Order can be amended only for unreceived lines, quantities, or prices; Supplier and currency cannot change.
- [ ] An amended line's ordered quantity cannot be less than the quantity already received; amendments preserve prior values and are audited.
- [ ] Once all ordered quantities are received, the Purchase Order remains Open until manually closed and allows only the close action.
- [ ] An Open Purchase Order with an unreceived remainder can close after that remainder is explicitly cancelled; cancelled quantity remains separate from received quantity.
- [ ] Closure records one reason: Fully Received, Cancelled Before Receipt, or Remaining Quantity Cancelled.
- [ ] Closed Purchase Orders cannot be reopened; subsequent purchasing uses a new Purchase Order.