# Medical Inventory MVP

Status: ready-for-agent

## Problem Statement

The business needs a reliable way to maintain its medical equipment and consumable catalog, record supplier purchasing, receive deliveries, and know what stock is available. It also needs item-level traceability where configured and a history of who changed business records. The MVP must be useful locally before the business chooses a server-hosting approach.

## Solution

Build a local-first, browser-based inventory application for one business and one stock location. The initial workflow covers Product and Supplier setup, manual Purchase Orders, partial and complete Receipts, Available Stock, one-time Opening Stock import, named User access, and read-only business audit history.

The application runs locally on the developer's computer through Docker Compose, binds to localhost, and uses React, Python FastAPI, and PostgreSQL. It uses synthetic/demo data and local email capture during development. Server hosting and detailed jurisdiction-specific policy analysis are deferred.

## User Stories

1. As an owner setting up the system, I want to bootstrap the first named User as the Account Manager, so that the business can invite staff without a shared default account.
2. As an Account Manager, I want to invite a person using a unique email address and a single-use link that expires after seven days, so that only intended operators can activate accounts.
3. As an Account Manager, I want to resend or revoke a pending invitation, so that I can recover from an expired or mistyped invite without creating an uncontrolled account.
4. As an invited operator, I want to activate an individual email/password account from my invitation, so that actions are attributable to me rather than to a shared team login.
5. As an active User, I want to reset my password through the account recovery flow, so that I can regain access without another User learning my password.
6. As an Account Manager, I want to deactivate a User and promptly revoke active sessions, so that a former operator can no longer access the application.
7. As a business operator, I want a deactivated User's identity retained in historical records, so that prior actions remain attributable.
8. As an Account Manager, I want to transfer the Account Manager designation to another active User, so that access management continues if I leave.
9. As an Account Manager, I want the application to prevent deactivation of the sole Account Manager until the designation is transferred, so that the business does not accidentally lose its access-management path.
10. As an operator, I want all active Users to share one operational role, so that the MVP does not require a configurable permission hierarchy.
11. As an operator, I want to create a Product with a unique SKU, name, medical-equipment-or-consumable type, and Stock Unit, so that every stock record refers to a well-identified catalog item.
12. As an operator, I want manufacturer, model, description, and typed External Identifiers to be optional Product details, so that the catalog can represent the information available for each item.
13. As an operator, I want an External Identifier to be unique among active Products by identifier type and Issuer, so that a manufacturer code or barcode does not ambiguously identify two active Products.
14. As an operator, I want a Product's tracking mode to be quantity-only, Serial Number, Lot with expiry, or Serial Number together with Lot, so that inventory detail matches the item being handled.
15. As an operator, I want Serial Numbers unique within their Product, so that each serialized physical unit can be distinguished.
16. As an operator, I want a Lot identified by Product, Issuer, and lot code with a required expiry date, so that received consumables remain traceable.
17. As an operator, I want to correct a Product SKU, Serial Number, Lot code, or expiry while retaining the prior value, actor, time, and reason, so that corrections do not erase history.
18. As an operator, I want tracking configuration changes allowed only when the Product has no on-hand stock and no open Purchase Order quantities, so that existing inventory and orders are not reinterpreted.
19. As an operator, I want to deactivate a Product with purchase or stock history rather than delete it, so that old Purchase Orders, Receipts, and audit entries remain meaningful.
20. As an operator, I want the initial Stock Unit choices to include each, pair, set, box, vial, bottle, roll, mL, L, g, kg, cm, and m, so that common countable and measurable stock can be represented consistently.
21. As an active User, I want to add a shared custom Stock Unit classified as countable or measurable, so that the catalog can support a needed unit without free-text inconsistency on individual Products.
22. As an operator, I want used Stock Units to keep their classification and be deactivated rather than deleted, so that historical quantities retain their meaning.
23. As an operator, I want countable Stock Unit quantities and conversions to remain whole numbers, so that indivisible items are never represented as fractional stock.
24. As an operator, I want measurable Stock Units to support up to three decimal places, so that quantities such as measured consumables can be recorded at the agreed precision.
25. As an operator, I want Serial Number-tracked Products to use a countable Stock Unit with exactly one Stock Unit per Serial Number, so that serialized identity and quantity cannot disagree.
26. As an operator, I want each Supplier Product Listing to represent one orderable pack of a Product, so that a Supplier can offer multiple pack sizes for the same Product.
27. As an operator, I want a Supplier Product Listing to retain the Supplier's item code and an explicit conversion into the Product's Stock Unit, so that purchasing packs can be reconciled to on-hand quantities.
28. As an operator, I want active Supplier item codes unique within their Supplier, so that one supplier code does not refer to multiple active pack listings.
29. As an operator, I want to deactivate a discontinued or materially changed Supplier Product Listing and create a replacement, so that historical Purchase Orders retain their original listing.
30. As a buyer, I want to create an editable Draft Purchase Order with Supplier, Supplier Product Listings, whole pack quantities, prices, currency, and notes, so that I can prepare an accurate request before sending it externally.
31. As a buyer, I want purchase prices and currency recorded on each Purchase Order rather than maintained as Supplier Product Listing defaults, so that each order preserves the price actually agreed for it.
32. As a buyer, I want to choose a Supplier Product Listing explicitly for each Purchase Order, so that multiple supplier and pack options remain available without preferred-supplier ranking.
33. As a buyer, I want to mark a Draft Purchase Order Open after sending it to the Supplier outside the application, so that the application reflects the operational handoff without needing supplier email integration.
34. As a buyer, I want Supplier and currency fixed once a Purchase Order is Open, so that its commercial context remains stable.
35. As a buyer, I want to amend only unreceived lines, quantities, or prices on an Open Purchase Order, with before-and-after history, so that changes preserve what was originally ordered and received.
36. As a buyer, I want an amended ordered quantity never to fall below the already received quantity, so that the Purchase Order cannot contradict its Receipts.
37. As a buyer, I want a Purchase Order to remain Open through partial Receipts and after full receipt until manually closed, so that staff explicitly complete the order lifecycle.
38. As a buyer, I want to close a Purchase Order with a reason of Fully Received, Cancelled Before Receipt, or Remaining Quantity Cancelled, so that unreceived and received quantities are distinguished.
39. As a buyer, I want Closed Purchase Orders to remain terminal and never be reopened, so that later purchasing is recorded on a new Purchase Order.
40. As a receiver, I want to record multiple Receipts against one Open Purchase Order, so that partial deliveries are represented without prematurely closing the order.
41. As a receiver, I want to record actual delivered whole pack quantities while preserving the ordered quantity, so that shortages and overages do not silently rewrite the Purchase Order.
42. As a receiver, I want an over-delivery recorded with a reason and accepted extra quantity reflected in Available Stock, so that usable excess stock is not lost from inventory history.
43. As a receiver, I want damaged quantity recorded as physically received but unavailable with a reason, so that stock balances distinguish damaged items from usable stock.
44. As an operator, I want supplier returns and disposal of damaged received stock deferred from the MVP, so that the initial receiving workflow remains focused on recording condition and availability.
45. As a receiver, I want a Substitute Delivery rejected with its mismatch recorded, so that the substitute Product is not silently added to stock and the ordered quantity remains outstanding.
46. As a receiver, I want a Lot already expired on arrival rejected and not posted as received, so that expired stock does not become Available Stock.
47. As a receiver, I want accepted quantities to become Available Stock when the Receipt is confirmed, so that usable inventory is immediately reflected.
48. As an operator, I want measurable Supplier pack conversions calculated at full precision and rounded once per transaction line to three decimal places using half-up, so that quantities follow consistent arithmetic without per-pack rounding accumulation.
49. As an operator, I want direct stock entries with more than three decimal places rejected rather than rounded, so that manually supplied quantities are not silently changed.
50. As an operator, I want to preview and post receipt corrections as linked audited changes while preserving the original posted Receipt, so that errors can be fixed without deleting history.
51. As an operator starting to use the system, I want to download a fixed UTF-8 Opening Stock CSV template, so that existing catalog stock can be loaded consistently.
52. As an operator, I want the Opening Stock CSV to reference existing active Products by SKU and never create or update catalog records, so that catalog maintenance and starting balances remain separate.
53. As an operator, I want Opening Stock quantities entered in each Product's Stock Unit with row detail matching its tracking mode, so that quantity-only, serial, Lot, and serial-plus-Lot Products can all be loaded.
54. As an operator, I want an Opening Stock import to include only usable stock, with serials and Lot/Issuer/expiry values required when that Product's tracking mode requires them, so that imported Available Stock is valid and traceable.
55. As an operator, I want unknown or inactive SKUs, tracking mismatches, invalid quantities, and duplicate tracking identities reported as row-level errors, so that bad data is corrected before posting.
56. As an operator, I want repeated SKU rows allowed only when distinct serial or Lot details make them valid, so that tracked inventory can be represented without accepting duplicate physical identities.
57. As an operator, I want a detailed preview of import errors, warnings, and totals by Product, tracking mode, and Stock Unit, so that I can review the result before changing stock.
58. As an operator, I want Opening Stock posted all-or-nothing only after explicit confirmation and only before any stock-affecting activity, so that an incomplete or repeated import cannot corrupt the starting balance.
59. As an operator, I want only one successful Opening Stock import and no edits or second import after posting, so that starting stock has a stable history.
60. As an operator, I want later Opening Stock mistakes corrected through separate audited stock corrections, so that the original import remains immutable.
61. As an operator, I want to view Available Stock by Product and its relevant Serial Number or Lot/expiry details, so that I can see what usable inventory the business holds.
62. As an active User, I want Business Audit Entries for business record creation, edits, deactivation, state transitions, stock corrections, rejected receipt attempts, and invitation lifecycle events, so that important actions are traceable.
63. As an active User, I want each Business Audit Entry to show actor, time, affected record, action, field-level before-and-after values, and any required reason, so that I can understand what changed and why.
64. As an active User, I want to inspect relevant audit history read-only, so that history is visible without allowing it to be rewritten.
65. As a business owner, I want audit history append-only and retained while the business account and referenced records exist, so that application Users cannot erase accountability.
66. As a developer, I want to run the application locally with Docker Compose using React, FastAPI, and PostgreSQL, so that the MVP can be built and verified before choosing server hosting.
67. As a developer, I want the application bound to localhost and populated only with synthetic/demo data during development, so that the local environment is not exposed to the LAN/public internet or filled with real business data.
68. As a developer, I want invitation and password-reset emails captured in a local development mailbox, so that account workflows can be tested without sending real email.
69. As a developer, I want PostgreSQL data persisted across local restarts and a documented deliberate reset path, so that local testing is repeatable without implying production backup guarantees.

## Implementation Decisions

- The MVP serves one business with one stock location and one shared operational User role. The Account Manager has additional User-access management duties, not a separate inventory permission hierarchy.
- The local development platform is a browser-based React application with a Python FastAPI API and PostgreSQL, started through Docker Compose and bound to localhost. Hosting, LAN/public access, and provider selection happen only after the local MVP works.
- Local development uses synthetic/demo data, a local email capture service, and a persistent PostgreSQL volume with a documented reset procedure. It does not provide production-grade backup/restore guarantees or send real email.
- Authentication uses invite-only named email/password accounts for the local MVP. MFA policy is deferred. First Account Manager setup is owner-controlled; invitations are unique-email, single-use, and expire after seven days. User deactivation blocks sign-in, revokes active sessions promptly, and retains identity/history. Manager transfer is audited; recovery when no Account Manager can sign in is out-of-band.
- A Product requires unique SKU, name, equipment/consumable type, and Stock Unit. Manufacturer, model, description, and multiple typed External Identifiers are optional. Active External Identifiers are unique by type and Issuer.
- Product tracking is quantity-only, Serial Number, Lot with expiry, or Serial Number with Lot. Serial Numbers are unique within Product. Lot identity is Product plus Issuer plus lot code, and every Lot requires expiry. Serial-tracked Products use a Countable Stock Unit with one unit per Serial Number.
- Product tracking mode may change only when on-hand stock is zero and there are no open Purchase Order quantities. Product SKU, Serial Number, Lot code, and expiry corrections retain prior values with actor, time, and reason. Products with purchase or stock history are deactivated rather than deleted.
- Initial Countable Stock Units are each, pair, set, box, vial, bottle, and roll. Initial Measurable Stock Units are mL, L, g, kg, cm, and m. Any active User may add a shared custom unit; names are unique, used-unit classification is immutable, and used units are deactivated rather than deleted.
- Countable quantities and conversions must be whole. Measurable quantities support up to three decimal places. Direct stock entry with excess precision is rejected. Supplier pack quantities on Purchase Orders and Receipts are whole pack counts. Each Supplier Product Listing supplies an explicit conversion into its Product's Stock Unit; no general cross-unit conversion engine is included. Measurable conversion results are rounded once per transaction line to three decimals using half-up.
- A Supplier Product Listing represents one Supplier/Product/orderable-pack combination. It stores Supplier item code and pack conversion; an active Supplier code is unique within that Supplier. One Supplier may have multiple pack listings for a Product. Listings do not store price, MOQ, lead-time defaults, or preferred-supplier ranking. Purchase Orders snapshot the selected listing and conversion. Retired or materially changed listings are deactivated and replaced.
- Purchase Orders record Supplier, Supplier Product Listings, whole pack quantities, unit prices, currency, and notes. Drafts are editable and are not hard-deleted. Staff mark a Purchase Order Open after sending it outside the system. Supplier and currency cannot change after Open. Audited amendments may change only unreceived lines, quantities, and prices, and cannot reduce ordered quantity below received quantity.
- Open Purchase Orders remain open through partial receipt and after full receipt until manually closed. Closure requires Fully Received, Cancelled Before Receipt, or Remaining Quantity Cancelled; received and cancelled quantities remain distinct. Closed Purchase Orders are terminal.
- Receipts may be partial. Accepted received quantity becomes Available Stock when confirmed. Over-delivery is recorded with a reason without silently changing the Purchase Order ordered quantity. Damaged quantity is physically received but unavailable and reasoned; return/disposal workflows are excluded. Substitute deliveries and lots already expired on arrival are rejected, with mismatch recorded and ordered quantity left outstanding.
- Opening Stock imports stock only for existing active Products, never catalog records. A fixed downloadable UTF-8 CSV uses SKU, quantity, Serial Number, Lot code, Issuer, and ISO `YYYY-MM-DD` expiry headers. Rows correspond to tracking mode; only usable stock is imported. Validation reports row-level errors/warnings and totals. No rows post unless all are valid and a User explicitly confirms; posting is atomic, occurs once before stock-affecting activity, and is immutable. Later corrections are separate audited corrections.
- Business Audit Entries cover business record creation, edits, deactivation, and state transitions for Products, Suppliers, Supplier Product Listings, Purchase Orders, Receipts, Users, and Opening Stock; stock corrections; rejected receipt attempts/mismatches; and invitation lifecycle events. Entries retain actor, timestamp, affected record, action, field-level before/after values, and required reason. All active Users can view relevant history read-only; application Users cannot edit/delete it. Ordinary page views and sign-in attempts are not business audit entries.
- No jurisdiction-specific compliance determination is made. Detailed Kenyan-law policy analysis is deferred and must not be presented as complete. Revisit required legal/security decisions before production hosting.

## Testing Decisions

- The approved primary seam is the authenticated browser application running in the local Docker Compose environment. Acceptance tests use synthetic fixtures and captured development email and verify behavior through the browser, including visible state and audit history rather than database internals.
- Test complete external workflows: first Account Manager setup and invitation lifecycle; Product and Stock Unit setup; Supplier Product Listing creation; Draft/Open/Closed Purchase Order behavior; partial Receipts, overages, damage, rejected substitutes, expired Lots, and corrections; Opening Stock preview and atomic posting; access deactivation and audit inspection; and local persistence/reset behavior.
- Include boundary cases for serial/Lot uniqueness, immutable historical references, countable versus measurable precision, half-up line-level conversions, invalid tracking data, invalid SKUs, duplicate rows, and attempts to post an invalid or repeated Opening Stock import.
- A good test asserts what a User can observe through the application and remains valid if internal modules or storage details change. It should not query database internals or test private implementation details as a substitute for the user-visible workflow.
- There is no existing application or test suite to use as prior art. Establish the browser acceptance-test harness as part of the MVP implementation; lower-level tests may supplement it where useful but do not replace the approved workflow seam.

## Out of Scope

- Customer sales, reservations, fulfillment, shipping, and returns.
- Multiple stock locations, cycle counts, and general stock adjustments beyond linked receipt corrections.
- Supplier integrations, automatic reorder suggestions, and automatic Purchase Orders.
- Accounting, landed costs, and inventory valuation.
- Return-to-Supplier and disposal workflows for damaged stock.
- Hosted deployment, managed-cloud/provider selection, LAN/public access, production email delivery, MFA policy, and production-grade backup/restore.
- Detailed Kenyan-law policy analysis or any claim that the MVP is legally compliant; revisit before production deployment.
- Patient, clinical, or treatment records.

## Further Notes

- The complete decision history and detailed domain language are in the Wayfinder map, its resolved decision tickets, and the root glossary. Use those as the source for decisions not repeated verbatim here.
- This specification covers the approved MVP destination. Tracer-bullet implementation tickets should be derived from this spec and include their real blocking dependencies.