---
default: patch
---

# Start with a forced server IP when system DNS is unavailable

Use the IP supplied by `--force-host` for startup host registration instead of performing redundant system DNS lookups. Startup without `--force-host` keeps its existing DNS behavior.
