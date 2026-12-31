# Medical Inventory

This context manages purchasing and stock for one business that sells medical equipment and consumables. The initial workflow covers supplier purchase orders, receiving, and making stock available.

## Language

**Product**:
A catalog item the business can purchase and hold as stock, identified by a business SKU and classified as medical equipment or a consumable. It may be tracked by quantity, serial number, lot with expiry, or serial number together with lot.

**SKU**:
The business-assigned code used to identify a Product within the business.

**External Identifier**:
A code assigned to a Product by an external organization, such as a manufacturer catalog number or barcode.

**Issuer**:
The manufacturer or other organization that assigned an External Identifier or Lot code; distinct from the Supplier that sells the Product.

**Supplier**:
A person or organization from which the business purchases products.

**User**:
An individual with a named account who can access the business's inventory system. A deactivated User cannot access the system, but remains identifiable in historical records.

**Account Manager**:
The designated User who can invite and deactivate other Users and transfer the designation to another active User. The Account Manager shares the same operational permissions as other active Users.

**Business Audit Entry**:
An append-only record of a business action, identifying the acting User, when it occurred, what record and fields changed, and the reason when one is required.

**Purchase Order**:
A request from the business to a supplier for specified products, quantities, and purchase prices. A purchase order may be fulfilled through multiple receipts.
_Avoid_: Order (when referring to a purchase order)

**Draft Purchase Order**:
A Purchase Order prepared for review that has not yet been marked as sent to its Supplier.

**Open Purchase Order**:
A Purchase Order marked as sent to its Supplier that has not been closed. It may have no receipts, partial receipts, or all ordered quantities received while awaiting manual closure.

**Closed Purchase Order**:
A terminal Purchase Order whose remaining quantities have been fully received or explicitly cancelled, with a recorded closure reason.

**Purchase Order Amendment**:
A recorded change to the unreceived portion of an Open Purchase Order that preserves the prior order values and receipt history.

**Receipt**:
A record of products delivered by a supplier against a purchase order; one purchase order may have multiple receipts.
_Avoid_: Receiving (when referring to the recorded delivery)

**Damaged Received Stock**:
Product quantity physically received but recorded as damaged and unavailable for use or sale. Return or disposal handling is outside the initial workflow.

**Substitute Delivery**:
A delivery containing a Product other than the one on the Purchase Order. In the initial workflow, it is rejected, the mismatch is recorded, and the ordered quantity remains outstanding.

**Stock Unit**:
The unit in which a product's on-hand quantity is counted. A Supplier-specific purchase unit may convert to a stock unit.

**Countable Stock Unit**:
A Stock Unit representing indivisible items, counted only in whole quantities.

**Measurable Stock Unit**:
A Stock Unit representing a measurable amount that may be counted fractionally, up to three decimal places in the initial MVP.

**Serial Number**:
An identifier for one individual physical unit of a Product. Within the business, a Serial Number identifies at most one unit of the same Product.

**Lot**:
A group of units of a Product identified by a shared code from an Issuer. Every tracked Lot has an expiry date.

**Supplier Product Listing**:
A Supplier's offer of one orderable pack of a Product, including the Supplier's item code and purchase-unit conversion to the Product's Stock Unit. A Supplier may have multiple listings for different packs of the same Product.

**Available Stock**:
Received stock that the business can use or sell. In the initial workflow, confirming a receipt makes its accepted quantity available.
_Avoid_: On-order stock

**Opening Stock**:
The usable stock quantity and tracking details recorded when the business first establishes its inventory in the system. Opening Stock is not a Supplier Receipt.