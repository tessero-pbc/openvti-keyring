// node --test scripts/ci/relay-push-env.test.mjs
// The store build's relay-native push switch (scripts/ci/relay-push-env.sh): off unless asked for by name, never
// beside the gateway path, refused on the wrong Firebase project; and what staging.yaml does with it.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const script = fileURLToPath(new URL("./relay-push-env.sh", import.meta.url));
const workflow = fs.readFileSync(new URL("../../.github/workflows/staging.yaml", import.meta.url), "utf8");

const run = (env) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "relay-push-env-"));
  fs.mkdirSync(path.join(root, "app/android/app"), { recursive: true });
  fs.writeFileSync(
    path.join(root, "app/android/app/google-services.json"),
    JSON.stringify({ project_info: { project_id: "test-project" } }),
  );
  fs.writeFileSync(path.join(root, "app/.env"), "MEDIATOR_URL=x\n");
  const r = spawnSync("bash", [script, "android"], {
    cwd: root,
    env: { PATH: process.env.PATH, ...env },
    encoding: "utf8",
  });
  const dotenv = fs.readFileSync(path.join(root, "app/.env"), "utf8");
  fs.rmSync(root, { recursive: true, force: true });
  return { code: r.status, out: `${r.stdout}${r.stderr}`, dotenv };
};

for (const value of [undefined, "", "false"]) {
  test(`PUSH_RELAY_NATIVE ${JSON.stringify(value)}: nothing is written`, () => {
    const r = run(value === undefined ? {} : { PUSH_RELAY_NATIVE: value });
    assert.equal(r.code, 0);
    assert.equal(r.dotenv, "MEDIATOR_URL=x\n");
  });
}

test("true on the relay's Firebase project: the flag is written", () => {
  const r = run({ PUSH_RELAY_NATIVE: "true", PUSH_FCM_PROJECT_ID: "test-project" });
  assert.equal(r.code, 0);
  assert.match(r.dotenv, /^PUSH_RELAY_NATIVE=true$/m);
});

test("a gateway URL wins: nothing is written", () => {
  const r = run({ PUSH_RELAY_NATIVE: "true", PUSH_GATEWAY_URL: "https://gw.example", PUSH_FCM_PROJECT_ID: "test-project" });
  assert.equal(r.code, 0);
  assert.doesNotMatch(r.dotenv, /PUSH_/);
});

for (const project of [undefined, "another-project"]) {
  test(`PUSH_FCM_PROJECT_ID ${project ?? "unset"}: the build is refused`, () => {
    const r = run({ PUSH_RELAY_NATIVE: "true", ...(project ? { PUSH_FCM_PROJECT_ID: project } : {}) });
    assert.equal(r.code, 1);
    assert.doesNotMatch(r.dotenv, /PUSH_/);
  });
}

test("a value that is not exactly true is refused, not guessed at", () => {
  assert.equal(run({ PUSH_RELAY_NATIVE: "TRUE", PUSH_FCM_PROJECT_ID: "test-project" }).code, 1);
});

test("staging.yaml runs it on both platforms and gives iOS the push entitlement only when a push path is on", () => {
  assert.match(workflow, /bash \.\.\/scripts\/ci\/relay-push-env\.sh android/);
  assert.match(workflow, /bash \.\.\/scripts\/ci\/relay-push-env\.sh ios/);
  assert.match(workflow, /if: \$\{\{ vars\.PUSH_GATEWAY_URL != '' \|\| vars\.PUSH_RELAY_NATIVE == 'true' \}\}/);
});
