# 11: Run locally and bootstrap the Account Manager

**What to build:** The developer can start the browser application, API, database, and local email capture service with Docker Compose on localhost, then create and sign in as the first named Account Manager. Local data persists between restarts and can be deliberately reset; only synthetic/demo data is used.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] The React application, FastAPI service, PostgreSQL database, and development email capture service run together through Docker Compose and are reachable only on localhost.
- [ ] An owner-controlled bootstrap flow creates the first Account Manager only when no account exists; the system does not ship a shared default account.
- [ ] The Account Manager can sign in to the local browser application.
- [ ] PostgreSQL data survives a local restart, and a documented deliberate reset returns the environment to its initial synthetic state.
- [ ] A browser-level smoke test verifies local startup and first Account Manager access.