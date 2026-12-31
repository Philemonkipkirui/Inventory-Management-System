import { defineConfig, devices } from "@playwright/test";

const composeProject = `ims-e2e-${process.pid}`;
const webHostPort = 5200 + (process.pid % 300);
const apiHostPort = webHostPort + 1;
process.env.IMS_E2E_COMPOSE_PROJECT = composeProject;
process.env.IMS_E2E_API_URL = `http://127.0.0.1:${apiHostPort}`;

export default defineConfig({
  testDir: "./e2e",
  globalTeardown: "./e2e/global-teardown.mjs",
  fullyParallel: false,
  reporter: "list",
  use: {
    baseURL: `http://127.0.0.1:${webHostPort}`,
    trace: "retain-on-failure",
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: "docker compose up --build",
    url: "http://127.0.0.1:5173/login",
    reuseExistingServer: false,
    timeout: 180_000,
    env: {
      COMPOSE_PROJECT_NAME: composeProject,
      JWT_SECRET_KEY: "e2e-only-not-for-real-data",
      WEB_HOST_PORT: String(webHostPort),
      API_HOST_PORT: String(apiHostPort),
      MAILPIT_HOST_PORT: String(apiHostPort + 1),
    },
  },
});