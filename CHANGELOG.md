# Release history

## 0.0.10 — 2026-12-09

- Download engine and browser services now run in a Rust core; the interface remains native Swift and AppKit.
- Redesigned main window with sidebar filters, live search, per-row actions, and a new app logo, menu-bar icon and download mark.
- Added a built-in mpv player for finished video and audio.
- More reliable downloads: ETag/Last-Modified resume validation, retry with back-off and Retry-After, adaptive connections on throttling, and a free-space check.
- Browser extension 0.4.0: right-click "Download with XDM New", redesigned popup with connection status, one shared code base for Chrome and Firefox, and removal of the browser's duplicate copy after a handoff. The extension ID changed.
- Per-browser **Install** buttons in Browser Monitoring for Chrome, Brave, Edge, Vivaldi, Arc and Firefox.
- Detected videos appear in the popup immediately instead of after extraction.
- Known: the build is Apple silicon only, ad-hoc signed and not notarized; Firefox keeps unsigned add-ons only for the session; the one-click Chromium install has not been confirmed in every browser.

## 0.0.9 — 2026-09-26

- Published the macOS 0.0.9 application archive.
- Published Chrome and Firefox browser monitor 0.3.1 bundles.
- Added segmented downloads, browser monitoring, media capture, native file actions, background menu-bar operation, and update support.
