# 08: Define Stock Unit quantity precision

Type: grilling

Status: resolved

Blocked by: None (can start immediately)

## Question

Which Stock Units in the MVP represent countable whole items versus measurable quantities, and what fractional precision is allowed for each measurable Stock Unit?

## Answer

- Preload these Countable Stock Units: each, pair, set, box, vial, bottle, and roll. Preload these Measurable Stock Units: mL, L, g, kg, cm, and m. A Product uses a Stock Unit that matches how its usable stock is counted; a box or bottle may itself be the Stock Unit.
- Any active User may add a shared, named custom Stock Unit and classify it as countable or measurable. Unit names are unique. Once any Product uses a unit, its classification cannot change; retire a used unit by deactivation, not deletion.
- Countable Stock Unit quantities and conversions into them must be whole numbers. A Product tracked by Serial Number uses a Countable Stock Unit, with exactly one Stock Unit per Serial Number.
- Measurable Stock Unit quantities support up to three decimal places. Values with more than three decimal places are rounded only when they result from a Supplier pack conversion; direct stock entry with excess precision is invalid.
- Purchase Order and Receipt quantities are whole counts of the selected Supplier Product Listing's orderable pack. Each listing supplies an explicit conversion into the Product's Stock Unit. The MVP does not automatically convert between related Stock Units such as L and mL.
- For a measurable Stock Unit conversion, multiply the whole pack count by the saved conversion at full precision, then round the transaction line result once to three decimal places using half-up. Do not round each pack separately.
- Opening Stock, Receipts, and on-hand quantities follow the same countable/measurable precision rules.