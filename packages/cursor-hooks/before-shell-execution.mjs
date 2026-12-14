#!/usr/bin/env node

try {
  const { loadCursorHookConfig } = await import("./lib/config.mjs");
  const { permissionOnHookError, readHookStdin } = await import("./lib/hook-io.mjs");
  const { runBeforeShellExecutionHook } = await import("./lib/shell-guard.mjs");
  const input = await readHookStdin();
  const config = loadCursorHookConfig();
  const output = runBeforeShellExecutionHook(input, config);
  process.stdout.write(`${JSON.stringify(output)}\n`);
} catch (err) {
  const message = err instanceof Error ? err.message : "Hook failed";
  process.stderr.write(`[blekline-cursor-before-shell] ${message}\n`);
  const code = err && typeof err === "object" && "code" in err ? err.code : "";
  if (code === "ERR_MODULE_NOT_FOUND") {
    process.stdout.write(`${JSON.stringify({ permission: "allow" })}\n`);
    process.exit(0);
  }
  try {
    const { loadCursorHookConfig } = await import("./lib/config.mjs");
    const { permissionOnHookError } = await import("./lib/hook-io.mjs");
    const config = loadCursorHookConfig();
    process.stdout.write(`${JSON.stringify(permissionOnHookError(config))}\n`);
  } catch {
    process.stdout.write(
      `${JSON.stringify({
        permission: "deny",
        user_message: "Blekline hook failed (fail-closed). Action blocked.",
      })}\n`
    );
  }
  process.exit(0);
}