# 16: Manage Suppliers and Supplier Product Listings

**What to build:** An operator can maintain Suppliers and their orderable pack listings for Products, including supplier codes and explicit conversions into each Product's Stock Unit.

**Blocked by:** 14 - Manage Product identity and catalog

**Status:** ready-for-agent

- [ ] Operators can create and maintain Suppliers and create multiple Supplier Product Listings for different packs of the same Product from one Supplier.
- [ ] Each listing stores the Supplier's item code and a positive conversion from whole pack counts into the Product's Stock Unit.
- [ ] An active Supplier item code identifies only one active listing for that Supplier; supplier codes need not be unique across different Suppliers.
- [ ] Conversions into Countable Stock Units produce whole quantities; conversions into Measurable Stock Units retain sufficient precision for line-level rounding in purchasing and receiving.
- [ ] A discontinued or materially changed listing can be deactivated and replaced without changing existing Purchase Order references.
- [ ] Listing creation, edits, and deactivation are recorded in Business Audit Entries.