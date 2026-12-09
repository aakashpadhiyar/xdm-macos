# Installation

The current public package is [XDM New 0.0.10](https://github.com/aakashpadhiyar/xdm-macos/releases/tag/0.0.10) for macOS 14 or later on Apple silicon.

1. Download the macOS archive only from this repository's Releases page.
2. Compare its SHA-256 checksum with the checksum in the release notes.
3. Extract the archive and move **XDM New.app** to `/Applications`.
4. Launch the application from `/Applications`.
5. The app is ad-hoc signed and not notarized. On first launch, right-click it and choose **Open**. If macOS still blocks it, open System Settings → Privacy & Security and choose **Open Anyway**.
6. Open **Browser Monitoring** in the app and press **Install** next to your browser. Chromium browsers (Chrome, Brave, Edge, Vivaldi, Arc) should ask you once to enable the extension after a restart; if yours does not, install the developer bundle from the same release. Firefox keeps unsigned add-ons only for the current session (*Load Temporary Add-on*) until a signed build is published.
7. Install only the browser-extension version listed for that application release.

FFmpeg may be required for downloads whose video and audio tracks are delivered separately.

The SHA-256 checksum for `XDM-New-macOS-0.0.10.zip` is (check it with `shasum -a 256 XDM-New-macOS-0.0.10.zip`):

```text
16b2a5f1f8141c07972cfbcf35b226837417dbc6bc59159a75d96a69925423d3
```

Do not bypass macOS security warnings for packages obtained from another source.
