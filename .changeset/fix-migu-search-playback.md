---
default: patch
---

# Restore Migu song search and playback

Use the current Migu search API and unsigned v2.4 playback API with the updated song metadata and request headers. Normalize quoted `MIGU_COOKIE` values and validate the returned audio format and URL before selecting a quality.
