import { spawnSync } from "node:child_process";

export default function globalTeardown() {
  const projectName = process.env.IMS_E2E_COMPOSE_PROJECT;
  if (!projectName) return;

  const result = spawnSync(
    "docker",
    ["compose", "-p", projectName, "down", "--volumes", "--remove-orphans"],
    { encoding: "utf8", stdio: "pipe" },
  );
  if (result.status !== 0) {
    throw new Error(`Could not clean up E2E Compose project ${projectName}: ${result.stderr}`);
  }
}