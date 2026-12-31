# 03: Define purchase order lifecycle and change rules

Type: grilling

Status: resolved

Blocked by: None (can start immediately)

## Question

What state transitions should a purchase order support from draft through sent, partial receipt, completion, and cancellation, and how may its lines or remaining quantities change after it is sent?

## Answer

- A Draft Purchase Order is editable and may be closed as Cancelled Before Receipt; it is not hard-deleted.
- Staff explicitly mark a Purchase Order Open after sending it to the Supplier outside the system. Supplier and currency are fixed once it is Open.
- An Open Purchase Order remains Open through partial receipts; receipt quantities are tracked without a separate partial-receipt PO state.
- Staff may amend only unreceived lines, quantities, or prices on an Open Purchase Order. Amendments preserve prior values and receipt history, and the amended ordered quantity for a line cannot be less than the quantity already received.
- Once all ordered quantities are received, the Purchase Order remains Open until staff manually close it. Only the close action is available while it is fully received.
- A Purchase Order closes with a reason: Fully Received, Cancelled Before Receipt, or Remaining Quantity Cancelled. Cancelling a remainder records the cancelled quantity separately from received quantities.
- Closed Purchase Orders are terminal and cannot be reopened. Any later purchase requires a new Purchase Order.