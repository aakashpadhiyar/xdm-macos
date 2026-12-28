# XDM New for macOS

XDM New is a macOS-focused download manager inspired by and derived from the historical [Xtreme Download Manager](https://github.com/subhra74/xdm) project.

This single repository hosts the [project website](https://aakashpadhiyar.github.io/xdm-macos/), public release packages, installation guidance, browser-integration documentation, update information, and support resources. Development source and internal history are maintained separately.

> **Current release:** [XDM New 0.0.11 for macOS](https://github.com/aakashpadhiyar/xdm-macos/releases/tag/0.0.11) (Apple silicon, macOS 14 or later), including browser monitor 0.5.2 packages for Chrome and Firefox.

## Downloads

- [Download XDM New 0.0.11 for macOS](https://github.com/aakashpadhiyar/xdm-macos/releases/download/0.0.11/XDM-New-macOS-0.0.11.zip)
- [Install the Firefox browser monitor](https://addons.mozilla.org/en-US/firefox/addon/xdm-new-browser-monitor/)
- [Download the Chrome 0.5.2 developer bundle](https://github.com/aakashpadhiyar/xdm-macos/releases/download/0.0.11/XDM-New-Chrome-extension-0.5.2.zip)
- [Download the source code of this release](https://github.com/aakashpadhiyar/xdm-macos/releases/download/0.0.11/XDM-New-0.0.11-source.tar.gz)
- [Open the project website](https://aakashpadhiyar.github.io/xdm-macos/)

Never download XDM New packages from unofficial mirrors.

## Capabilities

- Native macOS interface with light and dark appearance, sidebar filters and live search
- Rust download core: segmented downloads with 1–32 connections, adaptive to throttling servers
- Resilient transfers: retry with back-off, Retry-After support, resume validated by ETag or Last-Modified, free-space check
- Pause, resume, retry, queue, and history management
- Torrents and magnet links, with a choice of files
- Many links at once, speed limit, download times, proxy, and folders by file type
- Built-in mpv player for finished media: seek, speed, audio and subtitle tracks, resume position
- Browser monitoring for Chrome, Brave, Edge, Vivaldi, Arc and Firefox, with per-browser Install in the app
- Browser extension 0.5.2: right-click "Download with XDM New", one card per video with picture and formats, all links of a page, connection status
- Streaming-media detection (HLS and DASH) and YouTube and other sites through the bundled yt-dlp
- Video and audio merging through FFmpeg where required
- Download-completion notifications, previews, and Open With support
- Menu-bar background monitoring and startup-at-login control
- In-app update checks

## Documentation

- [Installation](INSTALL.md)
- [Support and issue reporting](SUPPORT.md)
- [Release history](CHANGELOG.md)

## Attribution and licensing

XDM New is based on the historical Xtreme Download Manager source tree published by Subhra Das Gupta under GPL-2.0. The upstream project is available at [subhra74/xdm](https://github.com/subhra74/xdm).

Any public executable derived from GPL-covered work must be distributed with access to its complete corresponding source under the applicable GPL terms. The older upstream source alone is not the corresponding source for a modified build.

XDM New is an independent modernization and is not an official release of the upstream Xtreme Download Manager project.

## Developer

Developed and maintained by [Aakash Padhiyar](https://github.com/aakashpadhiyar).
