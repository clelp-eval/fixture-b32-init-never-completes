# fixture-b32-init-never-completes

The server process starts and writes to stdout but never
implements the MCP transport. The `initialize` request is
never answered, so BOOT times out after 60 seconds.

## Install
```
npm install && npm run build
```
