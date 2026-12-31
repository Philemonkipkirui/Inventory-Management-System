# 14: Manage Product identity and catalog

**What to build:** An operator can create and maintain the Product catalog using required Product identity, Stock Unit selection, optional identifiers, and historical-safe deactivation.

**Blocked by:** 13 - Manage the Stock Unit catalog

**Status:** ready-for-agent

- [ ] A Product requires a unique SKU, name, type (medical equipment or consumable), and a Stock Unit; manufacturer, model, and description are optional.
- [ ] A Product can have multiple optional typed External Identifiers; active identifiers are unique by identifier type and Issuer.
- [ ] Operators can view, edit, and deactivate Products; a Product with purchase or stock history cannot be deleted.
- [ ] Corrections to a Product SKU or External Identifier preserve the prior value and record the actor, time, and reason.
- [ ] Product changes create Business Audit Entries visible in read-only history.