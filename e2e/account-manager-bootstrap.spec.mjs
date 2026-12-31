import { execFileSync, spawnSync } from "node:child_process";
import { expect, test } from "@playwright/test";

function runBootstrap(email, name, password) {
  return spawnSync(
    "docker",
    [
      "compose",
      "run",
      "--rm",
      "-e",
      `BOOTSTRAP_EMAIL=${email}`,
      "-e",
      `BOOTSTRAP_NAME=${name}`,
      "-e",
      `BOOTSTRAP_PASSWORD=${password}`,
      "api",
      "python",
      "-m",
      "app.bootstrap",
    ],
    {
      env: {
        ...process.env,
        COMPOSE_PROJECT_NAME: process.env.IMS_E2E_COMPOSE_PROJECT,
      },
      stdio: "pipe",
    },
  );
}

test("the owner bootstraps the first Account Manager and signs in", async ({ page }) => {
  const invalidEmail = runBootstrap("not-an-email", "Local Owner", "Synthetic-Local-Password-123!");
  expect(invalidEmail.status).not.toBe(0);
  expect(`${invalidEmail.stdout}${invalidEmail.stderr}`).toContain("BOOTSTRAP_EMAIL must be a valid email address");

  const bootstrap = runBootstrap("owner@example.test", "Local Owner", "Synthetic-Local-Password-123!");
  expect(bootstrap.status, `${bootstrap.stdout}${bootstrap.stderr}`).toBe(0);

  const duplicateBootstrap = runBootstrap("other@example.test", "Other Owner", "Another-Synthetic-Password-123!");
  expect(duplicateBootstrap.status).not.toBe(0);
  expect(`${duplicateBootstrap.stdout}${duplicateBootstrap.stderr}`).toContain("a User account already exists");

  await page.goto("/login");
  await page.getByLabel("Email").fill("owner@example.test");
  await page.getByLabel("Password").fill("Synthetic-Local-Password-123!");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByRole("heading", { name: "Medical Inventory" })).toBeVisible();
  await expect(page.getByText("Account Manager")).toBeVisible();
  await expect(page.getByText("Local Owner")).toBeVisible();

  execFileSync("docker", ["compose", "restart", "db", "api"], {
    env: { ...process.env, COMPOSE_PROJECT_NAME: process.env.IMS_E2E_COMPOSE_PROJECT },
    stdio: "pipe",
  });
  await expect.poll(async () => {
    const response = await fetch(`${process.env.IMS_E2E_API_URL}/api/health`).catch(() => null);
    return response?.ok ?? false;
  }).toBe(true);
  await page.reload();
  await expect(page.getByText("Local Owner")).toBeVisible();
});