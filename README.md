# Medical Inventory Local Development

## Start the local application

From the repository root, start the services:

```powershell
docker compose up --build
```

Open the browser app at <http://127.0.0.1:5173/login>. The API is available at `127.0.0.1:8001`; the local Mailpit inbox UI is at <http://127.0.0.1:8026>.

## Create the first Account Manager

The app intentionally has no public first-user signup route. In a second PowerShell terminal at the repository root, run the bootstrap command with the owner's name, email, and a unique password of at least 12 characters:

```powershell
docker compose run --rm `
  -e BOOTSTRAP_EMAIL="owner@example.test" `
  -e BOOTSTRAP_NAME="Local Owner" `
  -e BOOTSTRAP_PASSWORD="replace-with-a-unique-password-of-12-or-more-characters" `
  api python -m app.bootstrap
```

Then sign in at <http://127.0.0.1:5173/login>. Bootstrap refuses to create another User after the first account exists.

## Stop and reset local data

Stop containers but preserve the PostgreSQL volume:

```powershell
docker compose down
```

To deliberately reset the local environment, including deleting the PostgreSQL volume and its User accounts, run:

```powershell
docker compose down --volumes --remove-orphans
```

After reset, start the services again and bootstrap the first Account Manager. This removes local development data only for this Compose project; do not use it as a production data-management procedure.

## Browser acceptance test

Install the Playwright browser once if needed:

```powershell
npm.cmd exec playwright install chromium
```

Run the browser test:

```powershell
npm.cmd run test:e2e
```

The test uses a unique Compose project and synthetic credentials, then removes that E2E project's containers and database volume during teardown.