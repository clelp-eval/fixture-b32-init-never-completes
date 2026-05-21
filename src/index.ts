// Starts a process, writes to stdout, but never speaks MCP. The `initialize`
// request is never answered; BOOT times out.
process.stdout.write("clelp-eval b32: starting up\n");

// Keep the process alive forever without ever handling MCP framing.
setInterval(() => {
  process.stdout.write("clelp-eval b32: still alive, not answering MCP\n");
}, 5000);
