# Changelog

## 0.30.0 (2026-12-14)

### TL; DR;
- Replace the root CA
- Restore JOOX playback
- Restore Migu song search and playback
- Handle the desktop client's v3 search response

### Breaking changes
- [Replace the root CA](https://github.com/UnblockNeteaseMusic/server/commit/911aa6886a0105ad02aa028c612b308460372668)
   The root CA `ca.crt` and the default certificate `server.crt` and `server.key` are new, because the key of the old root CA was lost. The root CA is valid until 2031-11-24 and the default certificate until 2027-11-25.

   Install the new `ca.crt` in the system and in the client of Netease Cloud Music, and remove the old root CA. The old root CA no longer signs any certificate.

### Fixes
- [Restore JOOX playback](https://github.com/UnblockNeteaseMusic/server/commit/ccc88e2717dc909bbdb6df0c99bcd4e1508fed0a)
- [Restore Migu song search and playback](https://github.com/UnblockNeteaseMusic/server/commit/4b0607fdd3c8c568fb376ee36ff9ae1d133078a4)
- [Handle the desktop client's v3 search response](https://github.com/UnblockNeteaseMusic/server/commit/b6350132f0f3f3ba89e24d2d6bf920d1db3e2398)

## 0.29.0 (2026-11-25)

### TL; DR;
- Run yt-dlp in the Docker image with the Node.js runtime
- Support the xeapi encryption
- Standalone executables embed Node.js 26 and run on macOS
- Handle the Bilibili API errors
- Fix the Kuwo track API
- Scope the header overrides and correct the fallback
- Survive a refused response and an entry without a URL
- Show the local VIP badge
- Releases are built in a Nix dev shell, signed and published without tokens
- Renew the default certificate
- Replace the JOOX API
- Support newer Netease clients

### Fixes
- [Handle the Bilibili API errors](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Fix the Kuwo track API](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Scope the header overrides and correct the fallback](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Survive a refused response and an entry without a URL](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Show the local VIP badge](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Releases are built in a Nix dev shell, signed and published without tokens](https://github.com/UnblockNeteaseMusic/server/commit/10e5022504ba17d2dc5cbc68267b577403a10ba5)
- [Renew the default certificate](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Replace the JOOX API](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Support newer Netease clients](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)

### Features
- [Run yt-dlp in the Docker image with the Node.js runtime](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Support the xeapi encryption](https://github.com/UnblockNeteaseMusic/server/commit/4d02b7bd12e60ff3885a1c2f848c9020cec097e7)
- [Standalone executables embed Node.js 26 and run on macOS](https://github.com/UnblockNeteaseMusic/server/commit/0eeabd51da972cf37226e24c239084c8582277c5)

