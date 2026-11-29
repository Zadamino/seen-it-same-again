# MCP integration boundary
The marketplace UI is metadata-only. It never installs packages, runs commands, or calls submitted endpoints.

A separate worker should use the official MCP SDK:
- HTTP adapter: Streamable HTTP client, HTTPS-only endpoints, DNS/IP checks blocking private and metadata networks, short timeouts and response limits.
- STDIO adapter: only inside an isolated sandbox using an administrator-approved artifact digest; no submitted shell strings, host mounts, privileged containers or inherited secrets.
- Discovery: initialize, list tools, store schemas and an execution log.
- Invocation: authenticate, check permission, require explicit approval for sensitive tools, enforce timeouts, redact secrets and log outcomes.
