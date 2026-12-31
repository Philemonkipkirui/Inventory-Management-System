# 07: Choose the MVP application platform

Type: grilling

Status: resolved

Blocked by: None (can start immediately)

## Question

What application form, supported devices, deployment/hosting approach, and data-security constraints should guide the first build for this business?

## Answer

- The first milestone is local development and testing on the developer's computer; it is not a business-local deployment. Bind the app to localhost only.
- Build a browser-based React application, optimized for desktop/laptop use and usable on tablets, with a Python FastAPI API and PostgreSQL database.
- Use Docker Compose to start the local services. Persist PostgreSQL data in a local Docker volume and provide a documented deliberate reset path.
- Use a local development email capture tool for invitation and password-reset flows; do not send real email from the local environment.
- Use invite-only individual email/password accounts for the local MVP. Defer MFA policy until a later security/deployment review.
- Use synthetic/demo data only during local development. Do not promise production-grade backup or restore in this milestone.
- Defer LAN/public access, server hosting, and provider selection until the local MVP is working.
- Detailed Kenyan-law policy analysis is outside this MVP decision. Do not claim legal compliance or imply the relevant obligations have been determined; revisit any required analysis before production deployment.